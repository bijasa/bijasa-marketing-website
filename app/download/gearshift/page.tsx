import { ContentPage } from '@/components/ContentPage';
import { DownloadStarter } from '@/components/DownloadStarter';
import { searchMetadata } from '@/lib/search-metadata';
import { CONTACT_EMAIL } from '@/lib/content';

export const metadata = searchMetadata('Download GearShift',
  'Download GearShift, workshop software for car service garages, for Windows. Free to start.', '/download/gearshift/');

export default function DownloadGearShift() {
  return (
    <ContentPage eyebrow="Download" title="GearShift for Windows"
      intro="Workshop software for car service garages: a live floor of bays, job cards with photos, customer estimate approval, invoices and UPI or cash payments. Runs on your workshop computer, even without the internet.">
      <DownloadStarter product="gearshift" />
      <section>
        <h2>Install on Windows</h2>
        <ol>
          <li>Open the downloaded file, <code>GearShift-Windows-x64-Setup.exe</code> (64-bit Windows 10 or 11).</li>
          <li>If Windows shows <strong>Windows protected your PC</strong>, select <strong>More info</strong>, check the name, then <strong>Run anyway</strong>. Our installer is not code-signed yet.</li>
          <li>Accept the agreement and finish setup. Open <strong>GearShift</strong> from the Start menu, create your workshop account, and accept the agreement by typing your name.</li>
          <li>Use <strong>Back up workshop data</strong> from the Start menu regularly.</li>
        </ol>
        <p>Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · <a href="/work/gearshift/">About GearShift</a> · <a href="/download/bijadex/">Run a shop? Get Bijadex</a> · <a href="/download/">All downloads</a></p>
      </section>
    </ContentPage>
  );
}
