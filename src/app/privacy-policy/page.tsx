import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'
import SupportingOrgDisclosure from '@/components/policy/SupportingOrgDisclosure'
import ContactEmail from '@/components/policy/ContactEmail'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}`,
  path: '/privacy-policy',
})

const p = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'
const li = 'text-[14px] text-[#666] leading-[24px] font-[500]'
const h3 = 'text-[18px] text-[#333] pb-[10px] leading-[24px] font-[700]'

export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Privacy Policy</strong>
          </h1>
          <p className={p}>
            <em>Effective Date: 12-25-2026</em>
          </p>
          {/* Section 1 */}
          <ol className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Introduction</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            At {siteConfig.name}, accessible from{' '}
            {/* siteUrl(), not siteConfig.url -- see ContactDetails: the origin alone drops the GitHub Pages base path and links off this site. */}
            <a href={siteUrl('/')} className="text-[#0062cc] underline">
              {siteUrl('/')}
            </a>
            , your privacy is one of our primary concerns. This Privacy Policy document contains
            types of information we collect and record, and how we use it. By using our website, you
            hereby consent to our Privacy Policy and agree to its terms.
          </p>
          {/* Section 2 */}
          <ol className="list-decimal list-inside pb-[1em]" start={2}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Who We Are</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            Our website address is:{' '}
            <a href={siteUrl('/')} className="text-[#0062cc] underline">
              {siteUrl('/')}
            </a>
          </p>
          <p className={p}>
            {siteConfig.name} is the organization responsible for this website and for the personal
            data described in this policy.
          </p>
          <SupportingOrgDisclosure />
          {/* Section 3 */}
          <ol className="list-decimal list-inside pb-[1em]" start={3}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Information We Collect</strong>
              </h2>
            </li>
          </ol>
          <h3 className={h3}>3.1. Contact Form and Email</h3>
          <p className={p}>
            The contact form asks for your name, your email address and, if you like, a message. The
            form does not send anything by itself. It opens your own email app with a message to us,
            and we receive those details only if you send that message.
          </p>
          <p className={p}>
            If you write to us directly, or ask by email to be added to our newsletter, we receive
            your email address and whatever you put in the message.
          </p>
          <h3 className={h3}>3.2. Cookies</h3>
          <p className={p}>
            Our website sets one cookie, which remembers your answer to the cookie notice. It loads
            no analytics or advertising tags. See our{' '}
            <Link href="/cookie-policy" className="text-[#0062cc] underline">
              Cookie Policy
            </Link>{' '}
            for details.
          </p>
          <h3 className={h3}>3.3. Other Companies</h3>
          <p className={p}>
            The home page shows a video from YouTube and the contact page shows a Google map. Both
            come from Google, whose servers see your internet address when the video or map loads,
            and Google&apos;s privacy policy applies to them.
          </p>
          <p className={p}>
            If you choose to donate, the buttons open the GiveSendGo or PayPal website. Your card
            details go to that company, never to this website, and its own privacy policy applies
            there.
          </p>
          <p className={p}>This website has no comments, user accounts or file uploads.</p>
          {/* Section 4 */}
          <ol className="list-decimal list-inside pb-[1em]" start={4}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How We Use Your Information</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>We use the collected information for various purposes:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>To Operate and Maintain Our Website:</strong> Ensuring smooth functionality
              and user experience.
            </li>
            <li className={li}>
              <strong>To Improve Customer Service:</strong> Your information helps us respond to
              your requests and support needs more efficiently.
            </li>
            <li className={li}>
              <strong>To Provide Our Services:</strong> We use it to answer you and to arrange
              volunteering, flights or donations you ask about.
            </li>
          </ul>
          {/* Section 5 */}
          <ol className="list-decimal list-inside pb-[1em]" start={5}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Who We Share Your Data With</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            We respect your privacy and do not sell, trade, or rent your personal identification
            information to others. However:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Service Providers:</strong> We may share your information with third-party
              service providers to help us operate our website or administer activities on our
              behalf, such as our email provider.
            </li>
            <li className={li}>
              <strong>Legal Obligations:</strong> We may disclose your information if required to do
              so by law or in response to valid requests by public authorities.
            </li>
          </ul>
          {/* Section 6 */}
          <ol className="list-decimal list-inside pb-[1em]" start={6}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Data Retention</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            We keep emails for as long as we need them to respond to you, to do what you asked for,
            or to meet a legal obligation. You can ask us to delete them sooner.
          </p>
          {/* Section 7 */}
          <ol className="list-decimal list-inside pb-[1em]" start={7}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Your Rights Over Your Data</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>You have the following data protection rights:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Access and Portability:</strong> Request a copy of the personal data we hold
              about you.
            </li>
            <li className={li}>
              <strong>Correction:</strong> Request that we correct any personal information if it is
              inaccurate or incomplete.
            </li>
            <li className={li}>
              <strong>Erasure:</strong> Request that we erase your personal data, under certain
              conditions.
            </li>
            <li className={li}>
              <strong>Restrict Processing:</strong> Object to our processing of your personal data,
              under certain conditions.
            </li>
            <li className={li}>
              <strong>Withdraw Consent:</strong> Withdraw your consent at any time where we relied
              on your consent to process your personal information.
            </li>
          </ul>
          <p className={p}>
            To exercise these rights, please contact us at{' '}
            <ContactEmail className="text-[#0062cc] underline" />.
          </p>
          {/* Section 8 */}
          <ol start={8} className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Your Rights in the European Union, United Kingdom, and EEA (GDPR)</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            If you visit from the European Union, the United Kingdom, or the wider European Economic
            Area, the EU General Data Protection Regulation (GDPR) or the UK GDPR applies to our
            handling of your personal data, and this section supplements the rest of this policy.
          </p>
          <p className={p}>
            <strong>Legal bases.</strong> We process personal data only on these bases:
          </p>
          <ul className="list-disc pl-[20px] space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Consent:</strong> When you choose to send us your details, for example by
              email.
            </li>
            <li className={li}>
              <strong>Legitimate interests:</strong> Operating, securing, and improving this website
              (for example, essential cookies and server logs), balanced against your rights.
            </li>
            <li className={li}>
              <strong>Legal obligation:</strong> Where processing is required to comply with
              applicable law.
            </li>
          </ul>
          <p className={p}>
            <strong>Your rights.</strong> You have the right to: access the personal data we hold
            about you; have inaccurate data rectified; have your data erased; restrict or object to
            processing; receive your data in a portable format; and withdraw any consent you have
            given, at any time, without affecting the lawfulness of processing before withdrawal.
          </p>
          <p className={p}>
            <strong>Exercising your rights and complaints.</strong> Contact us using the details in
            the Contact section below to exercise any of these rights; we will respond within the
            time limits the GDPR sets. You also have the right to lodge a complaint with your
            national data protection supervisory authority (in the UK, the Information
            Commissioner&apos;s Office).
          </p>
          {/* Section 9 */}
          <ol start={9} className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Your California Privacy Rights (CCPA/CPRA)</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            If you are a California resident, the California Consumer Privacy Act, as amended by the
            California Privacy Rights Act (CCPA/CPRA), gives you specific rights, and this section
            supplements the rest of this policy.
          </p>
          <p className={p}>
            <strong>We do not sell or share your personal information.</strong> {siteConfig.name}{' '}
            has not sold it, or shared it for advertising, in the preceding 12 months, and this
            website loads no advertising tags. We do not knowingly collect or sell the personal
            information of anyone under 16.
          </p>
          <p className={p}>
            <strong>Your rights.</strong> You have the right to: know what personal information we
            collect, use, and disclose, and to access it; delete personal information we collected
            from you; correct inaccurate personal information; opt out of the sale or sharing of
            personal information; limit the use of sensitive personal information; and not be
            discriminated against for exercising any of these rights.
          </p>
          <p className={p}>
            <strong>Exercising your rights.</strong> Send a request using the details in the Contact
            section below. We will verify your request using information associated with your
            interactions with us, and you may use an authorized agent to submit a request on your
            behalf. We will respond within the timeframes California law requires.
          </p>
          {/* Section 10 */}
          <ol className="list-decimal list-inside pb-[1em]" start={10}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Security Measures</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            We implement measures to maintain the safety of your personal information:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Secure Socket Layer (SSL) Technology:</strong> To encrypt information sent
              between your browser and this website.
            </li>
            <li className={li}>
              <strong>Access Controls:</strong> Limited access to your personal data to those who
              have a business need to know.
            </li>
          </ul>
          <p className={p}>
            However, please note that no method of transmission over the Internet or method of
            electronic storage is 100% secure. Please do not send passwords or other sensitive
            details by email.
          </p>
          {/* Section 11 */}
          <ol className="list-decimal list-inside pb-[1em]" start={11}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Third-Party Links</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            Our website contains links to other sites and services. We have no control over and
            assume no responsibility for the content, privacy policies, or practices of any
            third-party sites or services. We encourage you to review the Privacy Policy of every
            site you visit.
          </p>
          {/* Section 12 */}
          <ol className="list-decimal list-inside pb-[1em]" start={12}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Children’s Privacy</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>Protecting the privacy of young children is especially important:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Age Restrictions:</strong> Our services are not intended for individuals under
              the age of 13.
            </li>
            <li className={li}>
              <strong>Parental Consent:</strong> We do not knowingly collect personal information
              from children under 13 without parental consent. If you believe we might have any
              information from or about a child under 13, please contact us immediately.
            </li>
          </ul>
          {/* Section 13 */}
          <ol className="list-decimal list-inside pb-[1em]" start={13}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>International Data Transfers</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            Your information may be transferred to, and maintained on, computers located outside of
            your state, province, country, or other governmental jurisdiction where data protection
            laws may differ:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Consent to Transfer:</strong> Your consent to this Privacy Policy followed by
              your submission of such information represents your agreement to that transfer.
            </li>
            <li className={li}>
              <strong>Compliance with Laws:</strong> We will take all steps reasonably necessary to
              ensure that your data is treated securely and in accordance with this Privacy Policy.
            </li>
          </ul>
          {/* Section 14 */}
          <ol className="list-decimal list-inside pb-[1em]" start={14}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Changes to This Privacy Policy</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>We may update our Privacy Policy from time to time:</p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className={li}>
              <strong>Notification of Changes:</strong> Any changes will be posted on this page with
              an updated effective date.
            </li>
            <li className={li}>
              <strong>Review Periodically:</strong> We encourage users to frequently check this page
              for any changes to stay informed about how we are helping to protect the personal
              information we collect.
            </li>
          </ul>
          {/* Section 15 */}
          <ol className="list-decimal list-inside pb-[1em]" start={15}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Contact Us</strong>
              </h2>
            </li>
          </ol>
          <p className={p}>
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ContactDetails />
          <p className={`${p} pt-[10px]`}>
            Your trust matters to us, and we are committed to protecting your personal information
            and using it responsibly.
          </p>{' '}
        </div>
      </div>
    </main>
  )
}
