#!/usr/bin/env node
/**
 * Post-deploy smoke check for FFC template sites.
 *
 * Usage: node scripts/smoke-check.mjs <base-url>
 *
 * Verifies that everything the template ships actually serves on the
 * deployed site:
 *   - Home page is reachable, status 200, renders footer-only critical UI,
 *     includes a CSP <meta> tag, theme-color, OG / Twitter cards, and a
 *     <link rel="manifest">
 *   - Footer policy routes are 200 and render policy headings
 *   - /robots.txt is 200 and lists Sitemap:
 *   - /sitemap.xml is 200 and contains <urlset>
 *   - /.well-known/security.txt or /security.txt is 200 with a Contact: line
 *     (unless the email is listed in siteConfig.pending, see
 *     scripts/security-contact.mjs) and a future RFC 3339 Expires: date
 *   - the manifest URL linked from the home page returns 200 JSON with
 *     name + icons
 *   - 404 page is branded when the deployment serves a branded 404
 *   - favicon.ico and icon.png are reachable
 *
 * Includes the retry-with-backoff the inline Python script had so the
 * check survives Pages-propagation lag right after a deploy.
 *
 * Exit codes:
 *   0  every check passed
 *   1  one or more checks failed (details on stderr)
 *   2  invalid usage
 */

import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { contactCheck, readPendingFields } from './security-contact.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { FAITHFUL_COPY, readSiteKind, isTemplateOnlyCheck } = createRequire(import.meta.url)(
  './smoke-site-kind.cjs'
)

const baseArg = process.argv[2]
if (!baseArg) {
  console.error('Usage: node scripts/smoke-check.mjs <base-url>')
  process.exit(2)
}
const BASE = baseArg.replace(/\/$/, '')
const BASE_URL = new URL(BASE)
const BASE_PATH = BASE_URL.pathname.replace(/\/$/, '')

function pathFromHref(href) {
  const url = new URL(href, BASE)
  let path = `${url.pathname}${url.search}`
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    path = path.slice(BASE_PATH.length) || '/'
  }
  return path.startsWith('/') ? path : `/${path}`
}

const TOTAL_DEADLINE_MS = 180 * 1000
const REQUEST_TIMEOUT_MS = 15 * 1000
const RETRY_DELAY_MS = 5 * 1000
const deadline = Date.now() + TOTAL_DEADLINE_MS
const RFC3339 = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-]\d{2}:\d{2})$/

function isSemanticallyValidRfc3339(raw) {
  const match = raw.match(RFC3339)
  if (!match) return false
  const [, yearRaw, monthRaw, dayRaw, hourRaw, minuteRaw, secondRaw, zoneRaw] = match
  const year = Number(yearRaw)
  const month = Number(monthRaw)
  const day = Number(dayRaw)
  const hour = Number(hourRaw)
  const minute = Number(minuteRaw)
  const second = Number(secondRaw)
  if (month < 1 || month > 12) return false
  if (hour > 23 || minute > 59 || second > 59) return false
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate()
  if (day < 1 || day > daysInMonth) return false
  if (zoneRaw !== 'Z') {
    const [offsetHourRaw, offsetMinuteRaw] = zoneRaw.slice(1).split(':')
    if (Number(offsetHourRaw) > 23 || Number(offsetMinuteRaw) > 59) return false
  }
  return !Number.isNaN(new Date(raw).getTime())
}

/**
 * Every response handed back by fetchWithRetry, so the ones nobody read can
 * be released before the process tries to exit.
 *
 * An unread `fetch` body whose payload does not fit in the socket buffer
 * holds its socket OPEN and REF'D, so node's event loop never drains and the
 * process never exits -- AFTER every check has already passed and the summary
 * has already printed. The all-pass path had no `process.exit` at all; the
 * failure path did, which is why only SUCCESSFUL runs hung.
 *
 * Observed twice on 2026-09-27 in FreeForCharity/FFC-EX-neurospike.org, a
 * site built from this template (runs 36348572740 and 36348828360):
 *
 *     20:35:56  41/41 checks passed
 *     20:41:08  ##[error]The action 'Post-deploy smoke check' has timed out
 *                         after 5 minutes.
 *
 * Both deploys had SUCCEEDED and both sites were live and correct; the job's
 * red was this alone, and each failure opened a "Production deployment
 * failed" incident issue for a deployment that had not failed. A check that
 * fails on success is worse than one that fails at random: it teaches
 * everyone to ignore it, which costs you the real failure later.
 *
 * It does not reproduce everywhere -- against the same URL from a different
 * network the script exits in 8 seconds -- because whether the socket lingers
 * depends on the server's keep-alive and the size of the unread payload.
 * That is what made it read as a flake. The trigger there was an app icon
 * growing from 101 KB to 340 KB.
 */
const openResponses = new Set()

/**
 * Cancels one response body, best effort.
 *
 * try/catch rather than `.catch()`: the latter only handles a REJECTED
 * promise, and a synchronous throw from `cancel()` (a locked or detached
 * stream) escapes before there is a promise to attach to -- turning cleanup
 * after a PASSING run into a crash.
 */
async function releaseBody(res) {
  if (!res || !res.body || res.bodyUsed) return

  try {
    await res.body.cancel()
  } catch {
    // A body already consumed, or a socket the peer has closed, must never
    // turn a passing run red during cleanup.
  }
}

/** Cancels the body of every response nobody read. */
async function releaseUnreadBodies() {
  for (const res of openResponses) {
    await releaseBody(res)
  }
  openResponses.clear()
}

/**
 * Exits once BOTH streams have actually flushed.
 *
 * Writing to a PIPE -- which is what a CI runner gives this process -- is
 * asynchronous, so a bare `process.exit()` can truncate output. Both streams
 * matter and stdout alone is the wrong half to wait for: the per-check lines
 * go to stdout, but the `Failures:` summary and the crash stack go to STDERR,
 * and those are what someone reads when a run goes red.
 */
function exitWhenFlushed(code) {
  process.exitCode = code

  let pending = 2
  const done = () => {
    pending -= 1
    if (pending === 0) process.exit(code)
  }

  process.stdout.write('', done)
  process.stderr.write('', done)
}

async function fetchWithRetry(path, options = {}) {
  const retry404 = options.retry404 !== false
  const url = `${BASE}${path}`
  let lastErr = null
  for (let attempt = 1; Date.now() < deadline; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        redirect: 'follow',
        headers: { 'User-Agent': 'ffc-smoke-check' },
      })
      clearTimeout(timer)
      // Retry on 5xx/429 and (during post-deploy propagation) 404.
      // Callers can disable 404 retry for expected fallback probes.
      if (res.status >= 500 || res.status === 429 || (retry404 && res.status === 404)) {
        lastErr = `HTTP ${res.status}`
        // Released here rather than tracked: this response is being thrown
        // away and nobody will ever read it. A 5xx or a propagation 404 still
        // carries an HTML error body.
        await releaseBody(res)
        await sleep(RETRY_DELAY_MS)
        continue
      }
      openResponses.add(res)
      return res
    } catch (err) {
      clearTimeout(timer)
      lastErr = err && err.message ? err.message : String(err)
      await sleep(RETRY_DELAY_MS)
    }
  }
  throw new Error(`Fetch deadline exceeded for ${url}: ${lastErr}`)
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

const results = []
// On a workflow-702 faithful copy the template-only head checks warn instead
// of failing (see scripts/smoke-site-kind.cjs).
const SITE_KIND = readSiteKind(ROOT)
function record(name, ok, detail = '') {
  if (!ok && SITE_KIND === FAITHFUL_COPY && isTemplateOnlyCheck(name)) {
    results.push({ name, ok: true, detail, warning: true })
    const msg = `${name}${detail ? ` — ${detail}` : ''} (template-only check, warning on a faithful copy)`
    console.log(`! ${msg}`)
    console.log(
      `::warning::${msg.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A')}`
    )
    return
  }
  results.push({ name, ok, detail })
  const mark = ok ? '✓' : '✗'
  const line = detail ? `${mark} ${name} — ${detail}` : `${mark} ${name}`
  console.log(line)
}

async function expect200(path, name = path) {
  try {
    const res = await fetchWithRetry(path)
    record(name, res.status === 200, `HTTP ${res.status}`)
    return res
  } catch (err) {
    record(name, false, err.message)
    return null
  }
}

async function smoke() {
  console.log(`Smoke checking ${BASE}\n`)

  // 1. Home page.
  const homeRes = await expect200('/', 'home page returns 200')
  let homeHtml = ''
  if (homeRes) {
    homeHtml = await homeRes.text()
    record(
      'home has Content-Security-Policy <meta>',
      /<meta[^>]+http-equiv=["']Content-Security-Policy["'][^>]+content=/i.test(homeHtml)
    )
    record(
      'home has <meta name="theme-color">',
      /<meta[^>]+name=["']theme-color["']/i.test(homeHtml)
    )
    record('home has Open Graph title', /<meta[^>]+property=["']og:title["']/i.test(homeHtml))
    record('home has Twitter card meta', /<meta[^>]+name=["']twitter:card["']/i.test(homeHtml))
    record('home has <link rel="manifest">', /<link[^>]+rel=["']manifest["']/i.test(homeHtml))
    record(
      'home renders footer',
      /<footer[\s>]/i.test(homeHtml) || /Free For Charity Policy/i.test(homeHtml)
    )
    record(
      'home renders footer policy links',
      /privacy-policy/i.test(homeHtml) && /terms-of-service/i.test(homeHtml)
    )
    record(
      'home advertises strict referrer policy',
      /<meta[^>]+name=["']referrer["'][^>]+content=["']strict-origin-when-cross-origin["']/i.test(
        homeHtml
      )
    )
  }

  // 2. Footer policy routes: the six pages of the FFC footer standard, with ONE
  // donation policy (the retired /free-for-charity-donation-policy is not
  // required, so a site that still serves it during the rollout passes too).
  const policyRoutes = [
    ['/privacy-policy', /Privacy Policy/i],
    ['/cookie-policy', /Cookie Policy/i],
    ['/terms-of-service', /Terms of Service/i],
    ['/donation-policy', /Donation Policy/i],
    ['/security-acknowledgements', /Security Acknowledgements/i],
    ['/vulnerability-disclosure-policy', /Vulnerability Disclosure Policy/i],
  ]
  for (const [path, headingPattern] of policyRoutes) {
    let res = await expect200(path, `${path} returns 200`)
    if (!res) continue
    let body = await res.text()
    let headingOk = headingPattern.test(body)

    // Local static servers often SPA-fallback extensionless paths to the home
    // page, while GitHub Pages resolves the exported .html file. Verify the
    // concrete artifact too so local smoke matches production Pages behavior.
    if (!headingOk && !path.endsWith('.html')) {
      const htmlRes = await fetchWithRetry(`${path}.html`).catch(() => null)
      if (htmlRes && htmlRes.status === 200) {
        body = await htmlRes.text()
        headingOk = headingPattern.test(body)
      }
    }

    record(`${path} renders expected policy heading`, headingOk)
  }

  // 3. robots + sitemap.
  const robotsRes = await expect200('/robots.txt')
  if (robotsRes) {
    const body = await robotsRes.text()
    record('robots.txt references Sitemap:', /^Sitemap:\s+https?:/im.test(body))
  }
  const sitemapRes = await expect200('/sitemap.xml')
  if (sitemapRes) {
    const body = await sitemapRes.text()
    record('sitemap.xml has <urlset>', /<urlset[\s>]/.test(body))
    record('sitemap.xml lists at least one URL', /<loc>https?:\/\//.test(body))
  }

  // 3. security.txt — try /.well-known/security.txt first (RFC 9116 §3
  // canonical location), fall back to /security.txt (root fallback that
  // ships because GitHub Pages does NOT serve dot-prefixed directories).
  // The check passes if EITHER serves a valid RFC 9116 file; we surface
  // which one we hit so deploys on Cloudflare/Netlify (both should work)
  // vs GH-Pages (only the root copy will serve) are visible.
  async function tryText(path, options = {}) {
    try {
      const r = await fetchWithRetry(path, options)
      if (r.status === 200) return { path, body: await r.text() }
    } catch {
      /* fall through */
    }
    return null
  }
  const secFile =
    (await tryText('/.well-known/security.txt', { retry404: false })) ??
    (await tryText('/security.txt'))
  if (!secFile) {
    record('security.txt served at /.well-known/security.txt or /security.txt', false)
  } else {
    record(`security.txt served at ${secFile.path}`, true)
    const { pending, error } = await readPendingFields(
      path.join(ROOT, 'src', 'lib', 'site.config.ts')
    )
    if (error) {
      console.log(
        `notice: could not read siteConfig.pending (${error}); nothing treated as pending`
      )
    }
    const contact = contactCheck(secFile.body, pending)
    record('security.txt has Contact:', contact.ok, contact.detail)
    if (contact.notice) console.log(`notice: ${contact.notice}`)
    const expiresMatch = /^Expires:\s*(.+)$/im.exec(secFile.body)
    if (expiresMatch) {
      const rawExpires = expiresMatch[1].trim()
      const expires = new Date(rawExpires)
      const valid = isSemanticallyValidRfc3339(rawExpires) && expires.getTime() > Date.now()
      record('security.txt Expires is in the future', valid, rawExpires)
    } else {
      record('security.txt has Expires:', false)
    }
  }

  // 5. Manifest. Verify the exact manifest linked by the home page instead
  // of probing a legacy endpoint first; otherwise stale fallback manifests can
  // hide regressions in the install metadata browsers actually consume.
  const manifestMatch = /<link[^>]+rel=["']manifest["'][^>]*href=["']([^"']+)["']/i.exec(homeHtml)
  const manifestPath = manifestMatch?.[1] ? pathFromHref(manifestMatch[1]) : '/manifest.webmanifest'
  const manifestRes = await fetchWithRetry(manifestPath, { retry404: false }).catch(() => null)
  if (!manifestRes || manifestRes.status !== 200) {
    record(
      `linked manifest served at ${manifestPath}`,
      false,
      manifestRes ? `HTTP ${manifestRes.status}` : 'fetch failed'
    )
  } else {
    record(`linked manifest served at ${manifestPath}`, true, `HTTP ${manifestRes.status}`)
    const ct = manifestRes.headers.get('content-type') || ''
    let manifest = null
    try {
      manifest = await manifestRes.json()
    } catch {
      record(`${manifestPath} parses as JSON`, false, `content-type: ${ct}`)
    }
    if (manifest) {
      record('manifest has name', !!manifest.name, manifest.name || '')
      record(
        'manifest has icons[]',
        Array.isArray(manifest.icons) && manifest.icons.length > 0,
        `${manifest.icons?.length ?? 0} icon(s)`
      )
      record(
        'manifest has theme_color or background_color',
        !!(manifest.theme_color || manifest.background_color)
      )
      // Verify every icon URL the manifest advertises actually resolves.
      // Catches the bug fixed in #319: a custom-domain deploy with
      // NEXT_PUBLIC_BASE_PATH=/repo would emit icon srcs like
      // /repo/android-chrome-192x192.png that 404 on the root-served
      // custom domain. The PWA install prompt fails silently otherwise.
      if (Array.isArray(manifest.icons)) {
        for (const icon of manifest.icons) {
          if (!icon?.src) continue
          const iconPath = icon.src ? pathFromHref(icon.src) : ''
          const r = iconPath ? await fetchWithRetry(iconPath).catch(() => null) : null
          const ok = r && r.status === 200
          record(`manifest icon ${icon.src} resolves`, ok, r ? `HTTP ${r.status}` : 'fetch failed')
        }
      }
    }
  }

  // 6. 404 route. Footer-only does not currently ship a branded not-found
  // route, so assert that the host returns a deterministic 404/200 fallback
  // and surface whether a branded heading is present without failing on it.
  const notFoundUrl = `/this-page-definitely-does-not-exist-${Date.now()}`
  const notFoundRes = await fetchWithRetry(notFoundUrl, { retry404: false }).catch(() => null)
  if (!notFoundRes) {
    record('404 fallback route reachable', false)
  } else {
    const body = await notFoundRes.text()
    record(
      '404 fallback route reachable',
      notFoundRes.status === 404 || notFoundRes.status === 200,
      `status ${notFoundRes.status}`
    )
    const branded = /can[&#x27;']?t find that page|Free For Charity/i.test(body)
    record(
      '404 fallback is branded when present',
      true,
      branded ? 'branded' : 'generic host fallback'
    )
  }

  // 7. Favicon + icon are reachable.
  await expect200('/favicon.ico')
  await expect200('/icon.png')

  // 7. Summary.
  const failed = results.filter((r) => !r.ok)
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
  if (failed.length) {
    console.error('\nFailures:')
    for (const r of failed) console.error(`  - ${r.name}${r.detail ? ` (${r.detail})` : ''}`)
  }

  // Before returning, not in a `finally` around the caller: the exit code is
  // decided here and cleanup must happen while it is still safe to await.
  await releaseUnreadBodies()

  return failed.length ? 1 : 0
}

smoke()
  .then(exitWhenFlushed)
  .catch(async (err) => {
    console.error('\nSmoke check crashed:', err && err.stack ? err.stack : err)
    await releaseUnreadBodies()
    exitWhenFlushed(1)
  })
