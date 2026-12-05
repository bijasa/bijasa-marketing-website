'use client';

import { useEffect, useState } from 'react';
import { track } from '@/lib/analytics';

type Platform = 'windows' | 'mac' | 'mobile' | 'other';
type Product = 'bijadex' | 'gearshift';

interface Asset { name: string; url: string; size: number }
interface Release { version: string; page: string; assets: Asset[] }

// Bijasa's release service (cached copy of GitHub's latest release, so visitors never hit GitHub's rate limit)
const RELEASES_API = 'https://bijasa-admin.bijasa-admin.workers.dev/api/v1/releases/';

const PRODUCTS: Record<Product, { name: string; repo: string; mac: boolean; windows: RegExp; macArm?: RegExp; macIntel?: RegExp }> = {
  bijadex: { name: 'Bijadex', repo: 'bijasa/bijadex-releases', mac: true, windows: /-win-x64\.exe$/, macArm: /-mac-arm64\.dmg$/, macIntel: /-mac-x64\.dmg$/ },
  gearshift: { name: 'GearShift', repo: 'bijasa/gearshift-releases', mac: false, windows: /^GearShift-Windows-x64-Setup\.exe$/ }
};

function detect(): Platform {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string; mobile?: boolean } };
  const ua = navigator.userAgent;
  if (nav.userAgentData?.mobile || /android|iphone|ipod|mobile/i.test(ua)) return 'mobile';
  // iPadOS reports itself as a Mac; a Mac has no touch points
  if (/macintosh|mac os x/i.test(ua) && navigator.maxTouchPoints > 1) return 'mobile';
  const platform = nav.userAgentData?.platform || navigator.platform || ua;
  if (/win/i.test(platform)) return 'windows';
  if (/mac/i.test(platform)) return 'mac';
  return 'other';
}

const mb = (bytes: number) => `${Math.round(bytes / 1048576)} MB`;

/**
 * Finds the newest release (via Bijasa's release service) and starts the right download for this computer.
 * Windows starts at once; Mac chooses Apple silicon or Intel; phones are told to use a computer.
 * Without JavaScript or GitHub, the plain links to the release page still work.
 */
export function DownloadStarter({ product }: { product: Product }) {
  const p = PRODUCTS[product];
  const releasePage = `https://github.com/${p.repo}/releases/latest`;
  const [platform, setPlatform] = useState<Platform>();
  const [release, setRelease] = useState<Release | null>();
  const [started, setStarted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPlatform(detect());
    fetch(RELEASES_API + product)
      .then(r => (r.ok ? r.json() : null))
      .then(setRelease)
      .catch(() => setRelease(null));
  }, [product]);

  const find = (pattern?: RegExp) => (pattern ? release?.assets.find(a => pattern.test(a.name)) : undefined);
  const windows = find(p.windows);
  const macArm = find(p.macArm);
  const macIntel = find(p.macIntel);
  const version = release?.version;

  const start = (asset: Asset | undefined, kind: string) => {
    if (!asset) { window.location.href = releasePage; return; }
    track('download_start', { product, platform: kind });
    setStarted(true);
    window.location.href = asset.url;
  };

  // Windows: start the download by itself once the file is known
  useEffect(() => {
    if (platform === 'windows' && windows && !started) {
      const timer = setTimeout(() => start(windows, 'windows'), 800);
      return () => clearTimeout(timer);
    }
  }, [platform, windows]); // eslint-disable-line react-hooks/exhaustive-deps

  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); } catch { /* clipboard blocked */ }
  };

  if (platform === 'mobile') {
    return (
      <section aria-live="polite">
        <h2>Open this page on your computer</h2>
        <p>{p.name} is a {p.mac ? 'Windows and Mac' : 'Windows'} app, so it installs on the computer at your {product === 'bijadex' ? 'counter' : 'workshop'}, not on a phone.
          Open <strong>bijasa.com/download/{product}/</strong> on that computer, or send this link to it.</p>
        <p className="dl-actions">
          <button type="button" className="btn btn-primary" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button>
          <a className="btn btn-outline" href={`https://wa.me/?text=${encodeURIComponent(`Download ${p.name}: https://bijasa.com/download/${product}/`)}`}>Send by WhatsApp</a>
        </p>
      </section>
    );
  }

  return (
    <section aria-live="polite">
      <h2>{started ? 'Your download has started' : `Download ${p.name}${version ? ` ${version}` : ''}`}</h2>
      {release === undefined && <p>Finding the latest version…</p>}
      {platform === 'windows' && windows && (
        <p>{started ? 'Check your browser’s downloads. ' : 'Starting the download for Windows… '}
          If it does not start, <a href={windows.url} onClick={() => track('download_start', { product, platform: 'windows' })}>download {windows.name}</a> ({mb(windows.size)}).</p>
      )}
      <p className="dl-actions">
        {(platform !== 'windows' || !windows) && (
          <button type="button" className="btn btn-primary" onClick={() => start(windows, 'windows')}>
            Windows{windows ? ` (${mb(windows.size)})` : ''}
          </button>
        )}
        {p.mac && <>
          <button type="button" className={`btn ${platform === 'mac' ? 'btn-primary' : 'btn-outline'}`} onClick={() => start(macArm, 'mac_arm64')}>
            Mac with Apple chip (M1 or newer)
          </button>
          <button type="button" className="btn btn-outline" onClick={() => start(macIntel, 'mac_x64')}>Mac with Intel chip</button>
        </>}
        <a className="btn btn-ghost" href={release?.page || releasePage}>All files and checksums</a>
      </p>
      {platform === 'mac' && !p.mac && <p>{p.name} runs on Windows only for now.</p>}
      {release === null && <p>Could not reach the download server. Use <a href={releasePage}>the release page</a> instead.</p>}
    </section>
  );
}
