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
const LAST_UPDATED = 'December 25, 2026'

const p = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'
const li = 'text-[14px] text-[#666] leading-[24px] font-[500]'
const h3 = 'text-[18px] text-[#333] pb-[10px] leading-[24px] font-[700]'

export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Cookie Policy</strong>
          </h1>
          <p className={p}>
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
          <p className={p}>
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
          <p className={p}>
            When you visit the {siteConfig.name} website, we use one cookie, to remember your cookie
            consent preferences. We do not use cookies for analytics, advertising or tracking.
          </p>
          {/* Section 3 */}
          <ol className="list-decimal list-inside pb-[1em]" start={3}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Types of Cookies We Use</strong>
              </h2>
            </li>
          </ol>
          <h3 className={h3}>3.1 Necessary Cookies</h3>
          <p className={p}>
            This cookie stores your cookie consent preferences. It does not store any personally
            identifiable information, and it is set only when you answer the cookie notice.
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Cookie name:</strong> cookie-consent
            </li>
            <li className={li}>
              <strong>Purpose:</strong> Stores your cookie preferences
            </li>
            <li className={li}>
              <strong>Duration:</strong> 12 months
            </li>
          </ul>
          <h3 className={h3}>3.2 Cookies From Other Companies</h3>
          <p className={p}>
            The home page shows a video from YouTube and the contact page shows a Google map. Both
            come from Google, which may set its own cookies when they load. Google&apos;s privacy
            policy explains them.
          </p>
          <p className={p}>
            The donate buttons open the GiveSendGo and PayPal websites, which set their own cookies
            once you open them. Other sites we link to have their own policies.
          </p>
          <h3 className={h3}>3.3 Analytics and Marketing Cookies</h3>
          <p className={p}>
            This website loads no analytics or marketing cookies, whichever answer you choose in the
            cookie notice. If that changes, we will ask for your consent and update this policy
            first.
          </p>
          {/* Section 4 */}
          <ol className="list-decimal list-inside pb-[1em]" start={4}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How to Manage Cookies</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>You have several options for managing cookies:</p>
          <h3 className={h3}>4.1 Cookie Notice</h3>
          <p className={p}>
            When you first visit our website, you&apos;ll see a cookie notice where you can accept
            or decline. You can change your answer at any time with the Cookie settings link at the
            bottom of the page.
          </p>
          <h3 className={h3}>4.2 Browser Settings</h3>
          <p className={p}>
            Most web browsers allow you to control cookies through their settings. You can
            typically:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>View what cookies are stored and delete them individually</li>
            <li className={li}>Block third-party cookies</li>
            <li className={li}>Block all cookies from specific websites</li>
            <li className={li}>Block all cookies from being set</li>
            <li className={li}>Delete all cookies when you close your browser</li>
          </ul>
          <p className={p}>
            If you delete or block our cookie, the website still works, but the cookie notice will
            appear again on your next visit.
          </p>
          {/* Section 5 */}
          <ol className="list-decimal list-inside pb-[1em]" start={5}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Do Not Track Signals</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            Some browsers have a &quot;Do Not Track&quot; feature that lets you tell websites that
            you do not want to have your online activities tracked. At this time, we do not respond
            to browser &quot;Do Not Track&quot; signals.
          </p>
          {/* Section 6 */}
          <ol className="list-decimal list-inside pb-[1em]" start={6}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Updates to This Cookie Policy</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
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
          <p className={p}>If you have questions about our use of cookies, please contact us:</p>
          <ContactDetails />
          {/* Section 8 */}
          <ol className="list-decimal list-inside pb-[1em]" start={8}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>More Information</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            For more information about how we handle your personal data, please see our{' '}
            <Link href="/privacy-policy" className="text-blue-600 underline">
              Privacy Policy
            </Link>
            .
          </p>{' '}
        </div>
      </div>
    </main>
  )
}
