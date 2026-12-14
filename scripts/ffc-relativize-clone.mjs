#!/usr/bin/env node
/**
 * Make the static clone's root-absolute URLs page-relative.
 *
 * Why: a root path such as `/wp-content/...` or `/about-us/` works on the
 * charity's own domain but 404s on the GitHub Pages preview, which serves the
 * site under `/<repo>/`. Clarke reviews copies side by side on that preview
 * (2026-12-13: "We need to be doing side by side URL reviews never trusting
 * just the build versions"), so the preview must render exactly like the
 * cutover will. Page-relative URLs work on both.
 *
 * Only URLs whose first path segment exists in the given directory (or is a
 * route the Next build generates) are rewritten, so unrelated strings in
 * inline scripts are left alone. Idempotent.
 *
 *   node scripts/ffc-relativize-clone.mjs [dir]   (default: public)
 */
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const GENERATED = new Set([
  'privacy-policy',
  'cookie-policy',
  'terms-of-service',
  'donation-policy',
  'vulnerability-disclosure-policy',
  'security-acknowledgements',
  'accessibility-statement',
])

const ORIGIN = 'https://lighthouseycs.org'

const SKIP_DIRS = /^(wp-content|wp-includes|wp-admin|_next|_ffc-assets|fonts\.g\w+\.com)$/

function htmlFiles(root, dir = root, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) {
      if (dir === root && SKIP_DIRS.test(name)) continue
      htmlFiles(root, p, out)
    } else if (name.endsWith('.html') && name !== '404.html') {
      out.push(p)
    }
  }
  return out
}

/** Rewrite root-absolute URLs in `html` for a page `depth` directories deep. */
export function relativize(html, depth, known) {
  const up = depth === 0 ? '' : '../'.repeat(depth)
  // A quote, paren, comma or whitespace, then "/" + first segment (not "//").
  return html
    .replace(/(["'(,\s])\/([A-Za-z0-9_][A-Za-z0-9_.-]*)(?=[/"'?#)\s,])/g, (m, pre, seg) =>
      known(seg) ? `${pre}${up}${seg}` : m
    )
    .replace(/(\s(?:href|src|action)=)(["'])\/\2/gi, (m, attr, q) => `${attr}${q}${up || './'}${q}`)
}

/**
 * Drop the WordPress emoji loader (settings JSON + the module that reads it).
 * It only fetches wp-emoji-release.min.js and s.w.org images, which a static
 * copy neither needs nor should call out to.
 */
export function stripEmojiLoader(html) {
  return html.replace(
    /<script id="wp-emoji-settings" type="application\/json">[\s\S]*?<\/script>\s*<script type="module">[\s\S]*?wp-emoji-loader[\s\S]*?<\/script>/g,
    ''
  )
}

/**
 * httrack sometimes writes one `../` too many (e.g. the GiveWP Google Fonts
 * link on every page). A browser clamps that at the domain root, so it works
 * on the charity's own domain, but on github.io it climbs out of /<repo>/ and
 * 404s. Clamp any run of `../` longer than the page depth. Only URLs whose
 * first segment exists at the site root are touched.
 */
export function clampDotDot(html, depth, known) {
  const up = depth === 0 ? './' : '../'.repeat(depth)
  return html.replace(
    /(["'(,\s])((?:\.\.\/)+)([A-Za-z0-9_][A-Za-z0-9_.-]*)(?=[/"'?#)\s,])/g,
    (m, pre, dots, seg) => (dots.length / 3 > depth && known(seg) ? `${pre}${up}${seg}` : m)
  )
}

/**
 * An import map resolves against the page, so the home page's
 * `"./wp-content/..."` entries break when ffc-wrap-policy-pages reuses that
 * head one folder down (the wrapper lifts attributes, not import-map JSON).
 */
export function fixImportMap(html, depth, known) {
  const up = depth === 0 ? './' : '../'.repeat(depth)
  return html.replace(
    /(<script\b[^>]*type=["']importmap["'][^>]*>)([\s\S]*?)(<\/script>)/gi,
    (m, a, json, z) =>
      a +
      json.replace(/"(?:\.\/|(?:\.\.\/)+)([A-Za-z0-9_][A-Za-z0-9_.-]*)\//g, (x, seg) =>
        known(seg) ? `"${up}${seg}/` : x
      ) +
      z
  )
}

/**
 * WordPress head links that point at server endpoints a static copy does not
 * have (RSS feeds, oEmbed and REST discovery, xmlrpc EditURI, shortlink) and
 * httrack's dns-prefetch rewritten to a local folder. Invisible to visitors,
 * but every one is a 404 on github.io and after cutover.
 */
export function stripDeadHeadLinks(html) {
  return html.replace(
    /<link\b(?=[^>]*\brel=["'](?:alternate|https:\/\/api\.w\.org\/|EditURI|shortlink|dns-prefetch)["'])[^>]*>\s*/gi,
    (m) => (/rel=["']alternate["'][^>]*hreflang=/i.test(m) ? m : '')
  )
}

/**
 * Head tags the FFC post-deploy smoke check wants on every page (CSP meta,
 * referrer policy, theme colour, web manifest, og:title, twitter:card). The
 * cloned theme relies on inline scripts, so the CSP only upgrades insecure
 * requests and blocks plugins and <base> hijacking. Idempotent. No icon links
 * are added: the cloned pages already link the charity's own site icon.
 */
export function addHeadTags(html, depth) {
  if (/name=["']ffc-head-tags["']/.test(html) || !/<head[\s>]/i.test(html)) return html
  const up = depth === 0 ? '' : '../'.repeat(depth)
  let tags =
    '<meta name="ffc-head-tags" content="1">' +
    `<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests; object-src 'none'; base-uri 'self'">`
  if (!/<meta[^>]+name=["']referrer["']/i.test(html))
    tags += '<meta name="referrer" content="strict-origin-when-cross-origin">'
  if (!/<meta[^>]+name=["']theme-color["']/i.test(html))
    tags += '<meta name="theme-color" content="#111111">'
  if (!/<link[^>]+rel=["']manifest["']/i.test(html))
    tags += `<link rel="manifest" href="${up}manifest.webmanifest">`
  if (!/<meta[^>]+property=["']og:title["']/i.test(html)) {
    const t = (html.match(/<title>([^<]*)<\/title>/i) || [])[1]
    if (t) tags += `<meta property="og:title" content="${t.replace(/"/g, '&quot;')}">`
  }
  if (!/<meta[^>]+name=["']twitter:card["']/i.test(html))
    tags += '<meta name="twitter:card" content="summary">'
  if (/<meta charset=["']?UTF-8["']?\s*\/?>/i.test(html))
    return html.replace(/<meta charset=["']?UTF-8["']?\s*\/?>/i, (m) => m + tags)
  return html.replace(/<head(\s[^>]*)?>/i, (m) => m + tags)
}

/**
 * Policy and 404 pages are wrapped in the home page's shell, so its menu marks
 * Home as the current page. Drop that marker on pages that are not home.
 */
export function stripCurrentNav(html) {
  return html
    .replace(/\s+aria-current=["']page["']/g, '')
    .replace(/(<li\b[^>]*\bclass=["'][^"']*?)\s*\bcurrent(?:-menu-item|_page_item)\b/g, '$1')
}

const NOT_HOME = new Set([
  'privacy-policy',
  'cookie-policy',
  'terms-of-service',
  'donation-policy',
  'vulnerability-disclosure-policy',
  'security-acknowledgements',
])

/** Root-absolute url(/x/...) in a stylesheet `depth` directories deep. */
export function relativizeCss(css, depth, known) {
  const up = depth === 0 ? './' : '../'.repeat(depth)
  return css.replace(/url\((["']?)\/([A-Za-z0-9_][A-Za-z0-9_.-]*)\//g, (m, q, seg) =>
    known(seg) ? `url(${q}${up}${seg}/` : m
  )
}

/**
 * Social-card URLs must be absolute (crawlers do not resolve relative ones),
 * so point og:/twitter: URL metas at the charity's own domain instead.
 */
export function absolutizeMeta(html, origin) {
  return html.replace(
    /(<meta\s+(?:property|name)=["'](?:og:(?:image|secure_url|url)|twitter:(?:image|url))["']\s+content=["'])(?:\.\.\/)*\.?\/?([^"':]*)(["'])/gi,
    (m, pre, path, q) => (/^https?:/i.test(path) ? m : `${pre}${origin}/${path}${q}`)
  )
}

export function relativizeDir(dir, { headTags = false } = {}) {
  const root = resolve(dir)
  const known = (seg) => GENERATED.has(seg) || existsSync(join(root, seg))
  let changed = 0
  for (const file of htmlFiles(root)) {
    const rel = relative(root, file).split(sep)
    const depth = rel.length - 1
    const before = readFileSync(file, 'utf8')
    const after = fixImportMap(
      clampDotDot(
        stripDeadHeadLinks(
          stripEmojiLoader(absolutizeMeta(relativize(before, depth, known), ORIGIN))
        ),
        depth,
        known
      ),
      depth,
      known
    )
    const tagged = headTags ? addHeadTags(after, depth) : after
    const final = NOT_HOME.has(rel[0]) ? stripCurrentNav(tagged) : tagged
    if (final !== before) {
      writeFileSync(file, final)
      changed++
    }
  }
  for (const font of ['fonts.googleapis.com']) {
    const d = join(root, font)
    if (!existsSync(d)) continue
    for (const name of readdirSync(d).filter((n) => n.endsWith('.css'))) {
      const p = join(d, name)
      const before = readFileSync(p, 'utf8')
      const after = relativizeCss(before, 1, known)
      if (after !== before) {
        writeFileSync(p, after)
        changed++
      }
    }
  }
  return changed
}

/**
 * Replace the template's not-found page (FFC design, "Awaiting information"
 * placeholders) with one in the cloned site's own design. A 404 page is served
 * at whatever path was requested, so page-relative URLs cannot work; a <base>
 * pointing at the site root (the /<repo>/ folder on github.io) fixes that.
 */
export async function write404(outDir) {
  const { wrapPolicyPage } = await import('./ffc-wrap-policy-pages.mjs')
  const shellPath = join(outDir, 'index.html')
  if (!existsSync(shellPath)) return false
  const shell = readFileSync(shellPath, 'utf8')
  const page =
    '<html><head><title>Page not found | Lighthouse Youth &amp; Community Services</title></head><body><main>' +
    '<h1>Page not found</h1><p>Sorry, the page you were looking for is not here.</p>' +
    '<p><a href="./">Go to the home page</a></p></main></body></html>'
  let html = wrapPolicyPage(shell, page, '', 0)
  if (!html) return false
  const base =
    '<script>document.write(\'<base href="\'+(location.hostname.slice(-10)===".github.io"' +
    '?"/"+location.pathname.split("/")[1]+"/":"/")+\'">\')</script>'
  html = html.replace(/<head(\s[^>]*)?>/i, (m) => m + base)
  html = html.replace(/<meta name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex">')
  html = stripCurrentNav(html)
  writeFileSync(join(outDir, '404.html'), html)
  // Next also exports 404/ and _not-found/ as ordinary pages, which GitHub
  // Pages serves with status 200. Pages serves 404.html (status 404) for any
  // missing path, so these copies are dropped.
  for (const d of ['404', '_not-found']) rmSync(join(outDir, d), { recursive: true, force: true })
  return true
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2] || 'public'
  const build = process.argv.includes('--404')
  const n = relativizeDir(dir, { headTags: build })
  const mf = join(resolve(dir), 'manifest.webmanifest')
  if (build && existsSync(mf)) {
    // The template manifest points at FFC's own icons at the domain root. Use
    // the charity's site icon, with URLs relative to the manifest itself so
    // they work on the github.io preview and on the real domain.
    const m = JSON.parse(readFileSync(mf, 'utf8'))
    const icon = 'wp-content/uploads/2024/01/WhatsApp-Image-2024-01-07-at-8.20.20-PM'
    m.start_url = './'
    m.scope = './'
    m.theme_color = '#111111'
    m.icons = [
      { src: `${icon}-150x150.png`, sizes: '150x150', type: 'image/png' },
      { src: `${icon}.png`, sizes: '443x328', type: 'image/png' },
    ]
    writeFileSync(mf, JSON.stringify(m))
  }
  console.log(`[ffc-relativize-clone] ${n} page(s) rewritten to page-relative URLs in ${dir}`)
  if (process.argv.includes('--404')) {
    const ok = await write404(resolve(dir))
    console.log(
      `[ffc-relativize-clone] 404.html ${ok ? 'rebuilt in the site design' : 'NOT rebuilt'}`
    )
  }
}
