import { searchMetadata } from '@/lib/search-metadata';
import { CookieSettingsLink } from '@/components/CookieConsent';
import { CONTACT_EMAIL } from '@/lib/content';

export const metadata = searchMetadata('Privacy Policy',
  'How bijasa.com handles your data: contact enquiries, cookies and Google Analytics.', '/privacy/');

const UPDATED = '1 January 2027';

export default function Privacy() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <>
      <main id="main" className="legal">
        <div className="legal-wrap">
          <div className="eyebrow">Privacy policy</div>
          <h1 className="legal-h">Your data, plainly.</h1>
          <p className="legal-lede">
            This page explains what information bijasa.com collects, why, and the choices you have. Last updated{' '}
            {UPDATED}.
          </p>

          <section>
            <h2>Who we are</h2>
            <p>
              This website is run by Bijasa (&ldquo;we&rdquo;, &ldquo;us&rdquo;). For any privacy question or request,
              email {mail}.
            </p>
          </section>

          <section>
            <h2>What we collect</h2>
            <h3>When you contact us</h3>
            <p>
              When you press Send on our contact form, we receive the name, email address, optional company and budget, project type and description you enter. The form sends them through our own server, hosted by Cloudflare, to Zoho Forms, which stores the message for us and emails it to us. Our server does not keep a copy. It uses your IP address briefly to limit repeated sending. If you choose to email us instead, nothing is sent until you press send in your email app. See{' '}
              <a href="https://www.zoho.com/privacy.html">Zoho&rsquo;s privacy policy</a>. We use these details to respond and discuss your enquiry, and keep them only as long as needed for the conversation and any work that follows. Please do not include confidential or sensitive information in a first enquiry.
            </p>
            <h3>When you book a call</h3>
            <p>
              The calendar on our <a href="/book/">booking page</a> is provided by Cal.com. It loads from Cal.com when
              you open that page, so Cal.com receives technical data such as your IP address, and may use its own
              cookies or browser storage. If you book, Cal.com processes your name, email address and answers for us,
              and sends the confirmation. We use them only to prepare for and hold the call. See{' '}
              <a href="https://cal.com/privacy">Cal.com&rsquo;s privacy policy</a>.
            </p>
            <h3>Analytics, only with your consent</h3>
            <p>
              If you click <strong>Accept</strong> on our cookie banner, we use Google Analytics 4 to understand how
              people find and use the site. It records things like the pages you view, how you arrived (for example a
              search or a link), your general location (country or city), device and browser type, and selected navigation, tool-launch, case-study and enquiry actions. Page addresses are limited to known routes; query strings, fragments and referrer paths are excluded. A fixed product label can identify a referral from our invoicing or typing tool. Google Analytics 4 does not store full IP addresses. We use browser-based analytics identifiers, and do not send contact-form entries or email-draft URLs to Google. Advertising signals are disabled.
            </p>
            <p>
              If you click <strong>Decline</strong>, or make no choice, Google Analytics is not loaded and no analytics
              cookies are set.
            </p>
            <h3>Cookie-free visit counts</h3>
            <p>
              Whatever you choose on the banner, we use Cloudflare Web Analytics to count visits. It sets no cookies,
              uses no local storage and does not identify or follow you across sites. It records the page address,
              the referring site, your country and your device and browser type, so we can see how many people visit
              each page.
            </p>
            <h3>Download pages</h3>
            <p>
              On our download pages, your browser tells our own server that the page was opened and, if you click, that a
              download started, with the app, your device type (for example Windows or phone) and where you came from (for
              example WhatsApp or LinkedIn, from the link or the referring site). We keep only daily totals. We do not store
              your IP address, set a cookie or give you an ID, so these counts cannot identify you.
            </p>
            <h3>Hosting</h3>
            <p>
              The site is hosted on GitHub Pages. Like most web hosts, GitHub may log technical data such as your IP
              address when you load the site, to keep the service secure. See{' '}
              <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">
                GitHub&rsquo;s privacy statement
              </a>
              . Our fonts are served from this site itself, so no font provider sees your visit.
            </p>
          </section>

          <section>
            <h2>Cookies and local storage</h2>
            <div className="legal-table" role="table" aria-label="Cookies used on this site">
              <div role="row" className="legal-row legal-row-h">
                <span role="columnheader">Name</span>
                <span role="columnheader">Purpose</span>
                <span role="columnheader">Duration</span>
              </div>
              <div role="row" className="legal-row">
                <span role="cell">
                  <code>bj-consent</code>
                </span>
                <span role="cell">Remembers your cookie choice (stored in your browser, not a cookie).</span>
                <span role="cell">Until you clear it</span>
              </div>
              <div role="row" className="legal-row">
                <span role="cell">
                  <code>bijasa_marketing_ga</code>
                </span>
                <span role="cell">Google Analytics: tells visits apart. Only after you accept.</span>
                <span role="cell">180 days, renewed with use</span>
              </div>
              <div role="row" className="legal-row">
                <span role="cell">
                  <code>bijasa_marketing_ga_VQ2CJHF54W</code>
                </span>
                <span role="cell">Google Analytics: keeps track of your session. Only after you accept.</span>
                <span role="cell">180 days, renewed with use</span>
              </div>
              <div role="row" className="legal-row">
                <span role="cell"><code>bj-attribution-source</code></span>
                <span role="cell">Remembers only whether this visit came from our invoicing or typing product, after consent (session storage).</span>
                <span role="cell">Until the browser tab closes</span>
              </div>
            </div>
            <p>
              After consent, approved public campaign labels can help us understand which launch links were used. We keep only a fixed label in this tab's session storage (bj-campaign.v1), until the tab closes or consent is withdrawn. Arbitrary query values are never forwarded. Draft preparation and email/copy actions are separate interaction events, never confirmed leads. A submission event is recorded, after consent, only when our contact form confirms that your message was accepted. It never includes what you wrote.
            </p>
            <p>
              You can change your choice at any time: <CookieSettingsLink label="open cookie settings" />. If you
              withdraw consent, we delete the analytics cookies from your browser.
            </p>
          </section>

          <section>
            <h2>Who else processes your data</h2>
            <p>
              Google (for analytics, if you accept), Cloudflare (cookie-free visit counts and passing on contact form messages), Zoho (contact form messages and our email), Cal.com (call bookings), GitHub (hosting) and the email provider you choose to contact us
              with. Google may process analytics data outside your country, including in the United States, under its
              own data-protection safeguards. We do not sell or share your personal data with anyone else.
            </p>
          </section>

          <section>
            <h2>How long we keep it</h2>
            <p>
              Analytics data is kept for the period set in our Google Analytics account, at most 14 months, and then
              deleted automatically. Contact form messages and emails you send us are kept only as long as needed to handle your enquiry and any
              work that follows.
            </p>
          </section>

          <section>
            <h2>Your rights</h2>
            <p>
              Depending on where you live, including under India&rsquo;s Digital Personal Data Protection Act, 2023
              and the EU/UK GDPR, you can ask to access, correct or delete the personal data we hold about you, withdraw
              consent, or complain to your data-protection authority. Email {mail} and we will respond within 30 days.
            </p>
          </section>

          <section>
            <h2>Changes</h2>
            <p>If we change this policy, we will update this page and the date at the top.</p>
          </section>
        </div>

      </main>
    </>
  );
}

