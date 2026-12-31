import { searchMetadata } from '@/lib/search-metadata';
import { CONTACT_EMAIL } from '@/lib/content';
import { TreeVignette } from '@/components/story/Sketch';
import BookingCalendar from '@/components/BookingCalendar';

export const metadata = searchMetadata('Book a Project Conversation',
  'Have software to build? Pick a time and speak directly with the Bijasa engineering team about your project.', '/book/');

export default function Book() {
  return <main id="main" className="legal book">
    <div className="legal-wrap">
      <header className="legal-head">
        <div>
          <div className="eyebrow">Book a call</div>
          <h1 className="legal-h">Let&rsquo;s talk about what you&rsquo;re building.</h1>
        </div>
        <div className="legal-tree"><TreeVignette /></div>
      </header>
      <p className="legal-lede">Tell us what you want to build and what stands in the way. You will speak directly with our engineering team, and leave with an honest view of the way forward.</p>

      <section aria-labelledby="time-h">
        <h2 id="time-h">Pick a time</h2>
        <p>Choose a slot and answer a few short questions about your project. We read every request and confirm the call by email.</p>
        <BookingCalendar />
      </section>

      <section aria-labelledby="other-h">
        <h2 id="other-h">Not ready for a call?</h2>
        <p>Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or <a href="/#contact">send us your idea in a few lines</a>.</p>
        <p>This calendar is for project enquiries only. For jobs and internships, see <a href="/careers/">Careers</a>.</p>
      </section>
    </div>
  </main>;
}
