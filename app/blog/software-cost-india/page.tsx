import { searchMetadata } from '@/lib/search-metadata';
import { posts, formatDate } from '@/lib/blog';
import { TreeVignette } from '@/components/story/Sketch';

const post = posts.find(p => p.slug === 'software-cost-india')!;
const url = `https://bijasa.com/blog/${post.slug}/`;

const base = searchMetadata('What Does Software Cost in India in 2026?', post.description, `/blog/${post.slug}/`, post.image);
export const metadata = { ...base, openGraph: { ...base.openGraph, type: 'article', publishedTime: post.date, authors: [post.author.name] } };

/** Market ranges compiled from published 2026 Indian price guides (see sources). Before GST. */
const ranges = [
  ['Business website (5 to 15 pages)', '₹10,000 – ₹50,000 (template)', '₹75,000 – ₹2.5 lakh (custom design)', 'up to ₹4 lakh'],
  ['Online store', '₹50,000 – ₹1.5 lakh (ready-made theme)', '₹1.5 – ₹5 lakh', '₹25 lakh+ (custom platform)'],
  ['Billing and stock software (one shop)', '₹50,000 – ₹1.5 lakh', '₹1.5 – ₹3 lakh', '₹6.5 – ₹15 lakh (full POS)'],
  ['AI chatbot', '₹30,000 – ₹75,000 (FAQ bot)', '₹50,000 – ₹1.5 lakh; ₹3 – ₹8 lakh with WhatsApp and CRM', '₹60 lakh+'],
  ['Mobile app', '₹1.5 – ₹4 lakh (simple)', '₹5 – ₹12 lakh basic; ₹15 – ₹40 lakh mid-size', '₹80 lakh+'],
  ['Custom business software or web app', '₹2 lakh', '₹3 – ₹10 lakh (one core workflow)', '₹25 lakh – ₹1 crore (enterprise)'],
] as const;

const drivers = [
  ['Integrations', 'Payment gateways, GST and e-invoicing, Tally, WhatsApp, shipping, your existing systems. Each one adds design, testing and failure cases.'],
  ['Users and roles', 'One owner logging in is simple. Cashiers, managers, branches and approvals mean permissions, and permissions mean testing.'],
  ['Working offline', 'Software that must keep running when the internet drops needs local storage and syncing. It is worth it at a shop counter, but it is real work.'],
  ['Moving your old data', 'Years of spreadsheets, old software exports or paper records have to be cleaned and imported. This is often underestimated.'],
  ['Design', 'A ready-made theme is cheap. A custom design system for a brand costs more, and is not always needed.'],
  ['Platforms', 'Android, iPhone and web are three targets. Cross-platform tools reduce the cost, but not to the price of one.'],
] as const;

const faqs = [
  ['How much does it cost to build an app in India in 2026?', 'Published 2026 price guides put a basic mobile app at about ₹5 to ₹12 lakh and a mid-size business app at ₹15 to ₹40 lakh, before 18% GST. Very simple apps can cost less; large platforms can cost much more.'],
  ['How much does custom billing software cost?', 'For one shop with GST billing and stock tracking, published ranges are roughly ₹50,000 to ₹3 lakh. A full point-of-sale system with analytics and integrations is quoted at ₹6.5 lakh and above.'],
  ['What does software maintenance cost after launch?', 'Most guides put hosting, maintenance and small changes at about 15 to 25% of the build cost every year.'],
  ['Is GST included in software quotes?', 'Usually not. Indian software quotes are normally given before 18% GST, so ask whether a quote includes it.'],
  ['Do I need custom software at all?', 'Not always. If a ready-made tool covers most of your work and the gaps are small, a subscription is cheaper. Custom software pays off when your way of working is your advantage, or when ready-made tools keep forcing workarounds.'],
] as const;

const sources = [
  ['itmtb.com', 'https://www.itmtb.com/blog/custom-software-development-cost-india'],
  ['codingclave.com: custom software', 'https://codingclave.com/blog/custom-software-development-cost-india'],
  ['nofeck.in', 'https://nofeck.in/custom-software-development-cost-india/'],
  ['rannlab.com', 'https://rannlab.com/custom-software-development-cost-in-india-2026/'],
  ['digitalxbrand.com', 'https://digitalxbrand.com/blog/custom-software-development-cost-india'],
  ['riolabz.com', 'https://www.riolabz.com/blogs/cost-of-mobile-app-development-in-india-in-2026'],
  ['gomilestone.com', 'https://www.gomilestone.com/blog/mobile-app-development-cost-india-2026'],
  ['codingclave.com: mobile apps', 'https://codingclave.com/blog/how-much-does-a-mobile-app-cost-in-india-2026'],
  ['redpulsesoftware.in', 'https://redpulsesoftware.in/blog/website-cost-india-2026-complete-guide'],
  ['syntellite.com', 'https://syntellite.com/blogs/website-development-cost-india/'],
  ['codevibe.in', 'https://codevibe.in/blog/ecommerce-website-development-cost-india'],
  ['murmusoftwareinfotech.com', 'https://murmusoftwareinfotech.com/blog/billing-software-development-cost-in-india'],
  ['manastudio.in', 'https://www.manastudio.in/app-development/inventory-billing-app'],
  ['whirldesigns.com', 'https://whirldesigns.com/blog/what-custom-software-costs-india'],
  ['secuodsoft.com', 'https://secuodsoft.com/blog/software-development/how-much-does-custom-pos-software-development-cost-in-india.php'],
  ['codingclave.com: chatbots', 'https://codingclave.com/blog/ai-chatbot-development-cost-india-2026'],
  ['decipherconsultancy.in', 'https://decipherconsultancy.in/ai-chatbot-cost-in-india-guide.html'],
] as const;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      image: `https://bijasa.com${post.image}`,
      mainEntityOfPage: url,
      author: { '@type': 'Person', name: post.author.name, jobTitle: 'Founder', worksFor: { '@id': 'https://bijasa.com/#organization' } },
      publisher: { '@id': 'https://bijasa.com/#organization' },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://bijasa.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://bijasa.com/blog/' },
        { '@type': 'ListItem', position: 3, name: 'What software costs', item: url },
      ],
    },
  ],
};

export default function SoftwareCostIndia() {
  return <main id="main" className="legal article">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    <div className="legal-wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a> / <span aria-current="page">What software costs</span></nav>
      <header className="legal-head">
        <div>
          <div className="eyebrow">Pricing, honestly</div>
          <h1 className="legal-h article-h">What does software cost in India in 2026?</h1>
        </div>
        <div className="legal-tree"><TreeVignette /></div>
      </header>
      <p className="article-meta">By <strong>{post.author.name}</strong>, {post.author.role} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read</p>

      <div className="prose">
        <p className="lede">&ldquo;How much will it cost?&rdquo; is the first question everyone asks, and the one most software companies avoid answering. So here are real numbers: the typical market ranges for six common kinds of projects, what pushes the price up, the costs people forget, and when you should not build custom software at all.</p>

        <h2>The short answer</h2>
        <p>For a small or growing business, most first projects land between <strong>₹1 lakh and ₹10 lakh</strong>. A simple website costs less. A full mobile platform or enterprise system costs much more. Here is how it breaks down.</p>
      </div>

      <div className="cost-table" role="region" aria-label="Typical software costs in India, 2026" tabIndex={0}>
        <table>
          <caption>Typical market ranges in India, 2026, before 18% GST</caption>
          <thead><tr><th scope="col">What you are building</th><th scope="col">Simple end</th><th scope="col">Typical range</th><th scope="col">Large end</th></tr></thead>
          <tbody>
            {ranges.map(([what, low, typical, high]) => <tr key={what}><th scope="row">{what}</th><td data-label="Simple end">{low}</td><td className="cost-typical" data-label="Typical range">{typical}</td><td data-label="Large end">{high}</td></tr>)}
          </tbody>
        </table>
      </div>

      <div className="prose">
        <h2>Where these numbers come from</h2>
        <p>We compiled them from more than fifteen price guides published in 2026 by Indian software companies, listed at the end of this article. To be fair about it: these are companies describing their own market, and they disagree a lot, especially at the cheap end. There is no independent survey of Indian software prices. So the table shows where most guides agree, not one company&rsquo;s price list.</p>
        <p>Treat the ranges as a planning guide. A real quote depends on what exactly you need, and the next two sections explain why two &ldquo;billing apps&rdquo; can be ₹60,000 apart.</p>

        <h2>What pushes the price up</h2>
        <ul>
          {drivers.map(([title, text]) => <li key={title}><strong>{title}.</strong> {text}</li>)}
        </ul>
        <p>Notice that none of these is about the number of screens. Screens are the easy part to estimate and the cheapest part to build. The cost sits underneath them.</p>

        <h2>The costs people forget</h2>
        <ul>
          <li><strong>GST.</strong> Quotes are usually before 18% GST. On a ₹4 lakh project that is another ₹72,000.</li>
          <li><strong>Running costs.</strong> Hosting, maintenance and small fixes typically cost 15 to 25% of the build price every year.</li>
          <li><strong>Usage charges.</strong> WhatsApp messages, SMS, payment gateway fees, AI usage and app store accounts are billed by other companies, every month.</li>
          <li><strong>Changes after launch.</strong> Once people use the software, they will ask for changes. Budget for them instead of being surprised.</li>
          <li><strong>Your own time.</strong> Someone on your side has to answer questions, test and give feedback. Good projects need a few hours of your week.</li>
        </ul>

        <h2>When you should not build custom software</h2>
        <p>Sometimes the honest answer is: don&rsquo;t. Ready-made billing apps for small shops cost a few thousand rupees a year. A theme-based online store can be live in days. A well-organised spreadsheet can carry a small team a long way. If you only need invoices, our own free <a href="https://invoicing.bijasa.com">invoicing tool</a> may be enough, with no signup.</p>
        <p>Custom software is worth paying for when:</p>
        <ul>
          <li>your way of working is part of what makes your business better, and ready-made tools force you to change it;</li>
          <li>your team spends hours every week on workarounds, copying data between tools or fixing mistakes;</li>
          <li>you have outgrown the spreadsheet: several people editing it, nobody trusting the numbers;</li>
          <li>you need two or three systems to talk to each other and no product does it.</li>
        </ul>

        <h2>How to get a quote you can trust</h2>
        <ol className="qa">
          <li><strong>Ask for a fixed scope in writing.</strong> A list of what is included, and just as important, what is not.</li>
          <li><strong>Ask what happens after launch.</strong> How long fixes are covered, and what support costs after that.</li>
          <li><strong>Pay in milestones tied to working software</strong>, not to dates or documents.</li>
          <li><strong>Ask when you will see it running on your real data.</strong> Weeks, not months.</li>
          <li><strong>Agree who owns the code</strong> before work starts, in writing.</li>
          <li><strong>Compare scope, not just the total.</strong> The cheapest quote often leaves out testing, data migration or support.</li>
        </ol>

        <h2>Where Bijasa&rsquo;s prices sit</h2>
        <p>Our quotes usually come in at the lower end of the ranges above. That is not because we cut corners. We are a small team with no sales layer, and we agree a fixed scope and price before work starts, so neither side pays for surprises. You see working software every week, and we stay after launch.</p>
        <p>And if what you need is a ready-made tool and not custom software, we will tell you that too.</p>
      </div>

      <section className="article-cta" aria-label="Get a free rough estimate">
        <h2>Get a free, honest estimate.</h2>
        <p>Tell us what you want to build in three lines. We will reply within one working day with a rough price range and what it depends on. No obligation.</p>
        <p className="actions"><a className="btn btn-primary" href="/#contact">Ask for an estimate</a><a className="btn btn-ghost" href="/services/">See our services</a></p>
      </section>

      <div className="prose">
        <h2>Questions people ask</h2>
        {faqs.map(([q, a]) => <section key={q} className="faq-item"><h3>{q}</h3><p>{a}</p></section>)}

        <h2>Sources</h2>
        <p className="sources-note">Ranges compiled on 3 December 2026 from these published price guides. Each is a company describing its own market.</p>
        <ul className="sources">
          {sources.map(([name, href]) => <li key={href}><a href={href} rel="nofollow noopener noreferrer" target="_blank">{name}</a></li>)}
        </ul>
      </div>
    </div>
  </main>;
}
