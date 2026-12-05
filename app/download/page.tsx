import { ContentPage } from '@/components/ContentPage';
import { searchMetadata } from '@/lib/search-metadata';
import { caseStudies } from '@/lib/case-studies';

export const metadata = searchMetadata('Downloads',
  'Download Bijasa desktop apps: Bijadex billing and stock software for shops, and GearShift workshop software for car garages.', '/download/');

const apps = ['bijadex', 'gearshift'] as const;

export default function Downloads() {
  return (
    <ContentPage eyebrow="Downloads" title="Bijasa desktop apps"
      intro="Choose an app. The download page picks the right file for your computer and shows how to install it.">
      {apps.map(slug => {
        const app = caseStudies.find(c => c.slug === slug)!;
        return (
          <section key={slug}>
            <h2>{app.brand}</h2>
            <p>{app.intro}</p>
            <p className="dl-actions">
              <a className="btn btn-primary" href={`/download/${slug}/`}>Download {app.brand}</a>
              <span style={{ alignSelf: 'center', color: 'var(--ink-2)' }}>{app.status}</span>
              <a className="text-link" href={`/work/${slug}/`}>About {app.brand}</a>
            </p>
          </section>
        );
      })}
    </ContentPage>
  );
}
