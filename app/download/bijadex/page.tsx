import { ContentPage } from '@/components/ContentPage';
import { DownloadStarter } from '@/components/DownloadStarter';
import { searchMetadata } from '@/lib/search-metadata';
import { CONTACT_EMAIL } from '@/lib/content';

export const metadata = searchMetadata('Download Bijadex',
  'Download Bijadex, billing and stock software for shops and supermarkets, for Windows or Mac. Free to start.', '/download/bijadex/');

export default function DownloadBijadex() {
  return (
    <ContentPage eyebrow="Download" title="Bijadex for Windows and Mac"
      intro="Billing and stock for shop counters: barcode scanning, weighed items, GST bills, UPI and khata. Records stay on your computer and billing keeps working without the internet.">
      <DownloadStarter product="bijadex" />
      <section>
        <h2>Install on Windows</h2>
        <ol>
          <li>Open the downloaded file, <code>Bijadex-…-win-x64.exe</code>.</li>
          <li>If Windows shows <strong>Windows protected your PC</strong>, select <strong>More info</strong>, check the name, then <strong>Run anyway</strong>. Our installer is not code-signed yet.</li>
          <li>Read and accept the agreement, then set up your shop. Bijadex updates itself when a new version is out.</li>
        </ol>
        <h2>Install on Mac</h2>
        <ol>
          <li>Open the downloaded <code>.dmg</code> and drag Bijadex to Applications.</li>
          <li>The first time, right-click Bijadex and choose <strong>Open</strong>.</li>
        </ol>
        <p>Already using Bijadex on Windows? You do not need to download again: it updates itself. Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · <a href="/work/bijadex/">About Bijadex</a> · <a href="/download/gearshift/">Run a car workshop? Get GearShift</a> · <a href="/download/">All downloads</a></p>
      </section>
    </ContentPage>
  );
}
