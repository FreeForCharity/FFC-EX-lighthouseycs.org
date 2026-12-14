import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import ContactDetails from '@/components/policy/ContactDetails'
import Link from 'next/link'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}`,
  path: '/cookie-policy',
})

// Update this date when the policy changes
const LAST_UPDATED = 'August 30, 2026'

export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Cookie Policy</strong>
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <em>Last Updated: {LAST_UPDATED}</em>
          </p>

          {/* Section 1 */}
          <ol className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>What Are Cookies?</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Cookies are small text files that are placed on your device when you visit a website.
            They are widely used to make websites work more efficiently and provide information to
            website owners. Cookies can be &quot;persistent&quot; or &quot;session&quot; cookies.
            Persistent cookies remain on your device after you close your browser, while session
            cookies are deleted when you close your browser.
          </p>

          {/* Section 2 */}
          <ol className="list-decimal list-inside pb-[1em]" start={2}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How We Use Cookies</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            When you visit our website, we use cookies to:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Remember your cookie consent preferences
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Understand how you use our website (in the EEA, the UK and Switzerland only after you
              opt in — see section 3.3)
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Analyze website traffic and user behavior (in the EEA, the UK and Switzerland only
              after you opt in — see section 3.3)
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Improve our website and user experience
            </li>
          </ul>

          {/* Section 3 */}
          <ol className="list-decimal list-inside pb-[1em]" start={3}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Types of Cookies We Use</strong>
              </h2>
            </li>
          </ol>

          {/* 3.1 Necessary Cookies */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>3.1 Necessary Cookies (Always Active)</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            These cookies are essential for the website to function properly. They enable basic
            features like storing your cookie consent preferences. These cookies do not store any
            personally identifiable information and cannot be disabled.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4 text-[#333]">Cookie Name</th>
                  <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                  <th className="text-left py-2 text-[#333]">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4 font-mono text-[#666]">cookie-consent</td>
                  <td className="py-2 pr-4 text-[#666]">Stores your cookie preferences</td>
                  <td className="py-2 text-[#666]">12 months</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3.2 Functional Cookies */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500] mt-[1em]">
            <strong>3.2 Functional Cookies (Always Active)</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            These cookies enable essential functionality such as donation processing and application
            forms. They are necessary for these services to work and cannot be disabled if you wish
            to use these features.
          </p>

          {/* Microsoft Forms */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2 text-[#333]">Microsoft Forms</h4>
            <p className="text-sm mb-2 text-[#666]">
              Used for our charity application form. Microsoft Forms may load additional third-party
              services (including HubSpot) for form analytics and feedback collection. These
              services are controlled by Microsoft.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 pr-4 text-[#333]">Service</th>
                    <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                    <th className="text-left py-2 text-[#333]">Load Trigger</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">Microsoft Forms</td>
                    <td className="py-2 pr-4 text-[#666]">Charity application form processing</td>
                    <td className="py-2 text-[#666]">When application modal opened</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-mono text-[#666]">
                      HubSpot (via Microsoft Forms)
                    </td>
                    <td className="py-2 pr-4 text-[#666]">Form analytics and feedback</td>
                    <td className="py-2 text-[#666]">Loaded by Microsoft Forms</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-2 text-gray-600">
              Privacy Policy:{' '}
              <a
                href="https://privacy.microsoft.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                https://privacy.microsoft.com/
              </a>
            </p>
            <p className="text-xs mt-1 text-gray-600">
              HubSpot Privacy:{' '}
              <a
                href="https://legal.hubspot.com/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                https://legal.hubspot.com/privacy-policy
              </a>
            </p>
          </div>

          {/* Zeffy */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2 text-[#333]">Zeffy Donation Platform</h4>
            <p className="text-sm mb-2 text-[#666]">
              Zero-fee donation processing platform embedded on our website to accept donations.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 pr-4 text-[#333]">Service</th>
                    <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                    <th className="text-left py-2 text-[#333]">Load Trigger</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2 pr-4 font-mono text-[#666]">Zeffy</td>
                    <td className="py-2 pr-4 text-[#666]">Donation form and payment processing</td>
                    <td className="py-2 text-[#666]">Embedded on donation section</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-2 text-gray-600">
              Privacy Policy:{' '}
              <a
                href="https://support.zeffy.com/legal-data-privacy-security-rt4a1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                https://support.zeffy.com/legal-data-privacy-security-rt4a1
              </a>
            </p>
          </div>

          {/* 3.3 Analytics Cookies */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500] mt-[1em]">
            <strong>3.3 Analytics Cookies</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            These cookies help us understand how visitors interact with our website by collecting
            and reporting information anonymously. We use this information to improve our website
            and user experience.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
            <p className="text-sm text-[#333] mb-2">
              <strong>When we ask permission first</strong>
            </p>
            <p className="text-sm text-[#666] mb-2">
              Where you are decides this. In the European Economic Area, the United Kingdom and
              Switzerland, Google Analytics sets{' '}
              <strong>
                no analytics or advertising cookies and collects no identifiers from your device
              </strong>{' '}
              until you accept. It still counts your visit in an aggregate, cookie-free way so we
              know how many people used the site — that measurement cannot be tied back to you or to
              your next visit.
            </p>
            <p className="text-sm text-[#666] mb-2">
              Everywhere else, including the United States, the cookies listed below are set from
              your first page view without requiring your prior opt-in, because no law there
              requires us to ask first. The cookie banner is still shown, and declining turns them
              off. Advertising data is also shared with Google in those regions to measure our
              Google Ad Grants search ads — you can stop that with the{' '}
              <strong>Do Not Sell or Share My Personal Information</strong> link in our footer or by
              sending a Global Privacy Control signal. Wherever you are, you can turn analytics off
              at any time using the Cookie Preferences link in our footer, and we will delete the
              cookies listed below when you do.
            </p>
            <p className="text-sm text-[#666]">
              <strong>Microsoft Clarity is different.</strong> It records how visitors move through
              pages, so it runs <strong>only if you explicitly accept</strong> analytics cookies —
              everywhere in the world, not just in Europe. Declining, or simply not answering the
              banner, keeps it off.
            </p>
          </div>

          {/* Google Analytics */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2 text-[#333]">Google Analytics</h4>
            <p className="text-sm mb-2 text-[#666]">
              Google Analytics is a web analytics service offered by Google that tracks and reports
              website traffic. We use Google Analytics to understand how users interact with our
              website.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 pr-4 text-[#333]">Cookie Name</th>
                    <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                    <th className="text-left py-2 text-[#333]">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">_ga</td>
                    <td className="py-2 pr-4 text-[#666]">Distinguishes unique users</td>
                    <td className="py-2 text-[#666]">2 years</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">_ga_*</td>
                    <td className="py-2 pr-4 text-[#666]">Maintains session state</td>
                    <td className="py-2 text-[#666]">2 years</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-mono text-[#666]">_gid</td>
                    <td className="py-2 pr-4 text-[#666]">Distinguishes users</td>
                    <td className="py-2 text-[#666]">24 hours</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-2 text-gray-600">
              Privacy Policy:{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                https://policies.google.com/privacy
              </a>
            </p>
          </div>

          {/* Microsoft Clarity */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2 text-[#333]">Microsoft Clarity</h4>
            <p className="text-sm mb-2 text-[#666]">
              Microsoft Clarity is a user behavior analytics tool that helps us understand how users
              interact with our website through session recordings and heatmaps.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 pr-4 text-[#333]">Cookie Name</th>
                    <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                    <th className="text-left py-2 text-[#333]">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">_clck</td>
                    <td className="py-2 pr-4 text-[#666]">Persists Clarity User ID</td>
                    <td className="py-2 text-[#666]">1 year</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-mono text-[#666]">_clsk</td>
                    <td className="py-2 pr-4 text-[#666]">Session cookie</td>
                    <td className="py-2 text-[#666]">1 day</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-2 text-gray-600">
              Privacy Policy:{' '}
              <a
                href="https://privacy.microsoft.com/en-us/privacystatement"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                https://privacy.microsoft.com/privacystatement
              </a>
            </p>
          </div>

          {/* 3.4 Marketing Cookies */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500] mt-[1em]">
            <strong>3.4 Marketing Cookies (Requires Consent)</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            These cookies are used to track visitors across websites. The intention is to display
            ads that are relevant and engaging for users and thereby more valuable for publishers
            and advertisers.
          </p>

          {/* Meta Pixel */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2 text-[#333]">Meta Pixel (Facebook Pixel)</h4>
            <p className="text-sm mb-2 text-[#666]">
              The Meta Pixel is an analytics tool that helps us measure the effectiveness of
              advertising by understanding the actions people take on our website.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 pr-4 text-[#333]">Cookie Name</th>
                    <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                    <th className="text-left py-2 text-[#333]">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">_fbp</td>
                    <td className="py-2 pr-4 text-[#666]">Tracks user behavior for advertising</td>
                    <td className="py-2 text-[#666]">3 months</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-mono text-[#666]">fr</td>
                    <td className="py-2 pr-4 text-[#666]">Enables ad delivery and targeting</td>
                    <td className="py-2 text-[#666]">3 months</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-2 text-gray-600">
              Privacy Policy:{' '}
              <a
                href="https://www.facebook.com/privacy/policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                https://www.facebook.com/privacy/policy/
              </a>
            </p>
          </div>

          {/* Google Ads / Ad Grants conversion tracking */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2 text-[#333]">
              Google Ads conversion tracking (Ad Grants)
            </h4>
            <p className="text-sm mb-2 text-[#666]">
              This site advertises through Google Ad Grants, which gives nonprofits free search
              advertising. Keeping that grant requires us to measure which ads lead to a donation or
              a volunteer sign-up, so where advertising storage is permitted Google may set the
              cookies below. They are advertising cookies, not analytics: the{' '}
              <em>Do Not Sell or Share My Personal Information</em> link in our footer, and a
              browser sending Global Privacy Control, both stop them being set and delete the ones
              already on your device.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 pr-4 text-[#333]">Cookie Name</th>
                    <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                    <th className="text-left py-2 text-[#333]">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">_gcl_au</td>
                    <td className="py-2 pr-4 text-[#666]">
                      Links an ad click to a later action on this site
                    </td>
                    <td className="py-2 text-[#666]">3 months</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 pr-4 font-mono text-[#666]">_gcl_aw, _gcl_dc, _gcl_gb</td>
                    <td className="py-2 pr-4 text-[#666]">
                      Records which kind of ad click brought you here; which one is set depends on
                      the ad
                    </td>
                    <td className="py-2 text-[#666]">90 days</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-mono text-[#666]">_gac_&lt;property-id&gt;</td>
                    <td className="py-2 pr-4 text-[#666]">
                      Carries ad-click details to our analytics property so a conversion can be
                      credited
                    </td>
                    <td className="py-2 text-[#666]">90 days</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-2 text-gray-600">
              We do <strong>not</strong> enable personalized or remarketing advertising. Ad Grants
              accounts cannot use it, and we leave that signal switched off.
            </p>
          </div>

          {/* Section 4 */}
          <ol className="list-decimal list-inside pb-[1em]" start={4}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How to Manage Cookies</strong>
              </h2>
            </li>
          </ol>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            You have several options for managing cookies:
          </p>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>4.1 Cookie Consent Banner</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            When you first visit our website, you&apos;ll see a cookie consent banner. You can:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Accept All:</strong> Allow all cookies including analytics and marketing
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Decline All:</strong> Only essential cookies will be used
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Customize:</strong> Choose which types of cookies you want to allow
            </li>
          </ul>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500] mt-[1em]">
            <strong>4.2 Browser Settings</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Most web browsers allow you to control cookies through their settings. You can
            typically:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              View what cookies are stored and delete them individually
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Block third-party cookies
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Block all cookies from specific websites
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Block all cookies from being set
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Delete all cookies when you close your browser
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Please note that if you block all cookies, you may not be able to use all features of
            our website.
          </p>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500] mt-[1em]">
            <strong>4.3 Opt-Out Links</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            You can opt out of specific third-party cookies:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Google Analytics:</strong>{' '}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Google Analytics Opt-out Browser Add-on
              </a>
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Meta (Facebook):</strong>{' '}
              <a
                href="https://www.facebook.com/settings/?tab=ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Facebook Ad Settings
              </a>
            </li>
          </ul>

          {/* Section 5 */}
          <ol className="list-decimal list-inside pb-[1em]" start={5}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Do Not Track and Global Privacy Control</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This site reads the Global Privacy Control (GPC) signal and treats it as an opt-out of
            advertising data sharing. The check runs before any Google tag loads, so a browser
            sending GPC has no new advertising cookie set, and any left on your device by an earlier
            visit are deleted when the page&apos;s consent code runs. We do share advertising data
            with Google to measure our Google Ad Grants search ads, which California law may treat
            as &ldquo;sharing&rdquo; for cross-context behavioral advertising, so there is a real
            opt-out to exercise — GPC exercises it automatically, and so does the{' '}
            <strong>Do Not Sell or Share My Personal Information</strong> link in the footer. Do Not
            Track (DNT) is a separate, deprecated signal with no agreed meaning, and we do not act
            on it. GPC opts you out of sale and sharing, not of basic analytics: outside the EEA,
            the UK and Switzerland analytics cookies are set automatically, and you can turn them
            off at any time via the Cookie Preferences link in the footer — we delete the cookies
            this site set when you do. Session recording (Microsoft Clarity) and marketing tags
            (Meta Pixel) load only after your explicit opt-in, everywhere in the world.
          </p>

          {/* Section 6 */}
          <ol className="list-decimal list-inside pb-[1em]" start={6}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Updates to This Cookie Policy</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We may update this Cookie Policy from time to time to reflect changes in our practices
            or for other operational, legal, or regulatory reasons. Please review this policy
            periodically for changes.
          </p>

          {/* Section 7 */}
          <ol className="list-decimal list-inside pb-[1em]" start={7}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Contact Us</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            If you have questions about our use of cookies, please contact us:
          </p>
          <ContactDetails />

          {/* Section 8 */}
          <ol className="list-decimal list-inside pb-[1em]" start={8}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>More Information</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            For more information about how we handle your personal data, please see our{' '}
            <Link href="/privacy-policy" className="text-blue-600 underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
