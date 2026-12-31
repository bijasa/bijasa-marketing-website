'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';

const CAL_LINK = 'bijasa/project-conversation';
const EMBED_JS = 'https://app.cal.com/embed/embed.js';

type CalFn = ((...args: unknown[]) => void) & { q?: unknown[]; ns?: Record<string, unknown>; loaded?: boolean };
declare global { interface Window { Cal?: CalFn } }

/** Bijasa colours for the Cal.com calendar (names from Cal.com's embed docs, without the "--"). */
const colours = {
  'cal-brand': '#c3773e', 'cal-brand-emphasis': '#a9622f', 'cal-brand-text': '#18130e',
  'cal-brand-subtle': '#ecd9c6', 'cal-brand-accent': '#18130e',
  'cal-text': '#3d342a', 'cal-text-emphasis': '#18130e', 'cal-text-subtle': '#5c5145', 'cal-text-muted': '#74685a',
  'cal-bg': '#fbf8f2', 'cal-bg-muted': '#faf6ed', 'cal-bg-subtle': '#f4f0e7', 'cal-bg-emphasis': '#ece3d3',
  'cal-border': '#d8ccb9', 'cal-border-subtle': '#e4dac9', 'cal-border-muted': '#ece3d3', 'cal-border-emphasis': '#8a7b69',
  'cal-border-booker': '#fbf8f2', 'cal-border-booker-width': '0px',
};

/** Queue calls until Cal.com's script has loaded, as its own snippet does. */
function cal(): CalFn {
  if (window.Cal) return window.Cal;
  const fn: CalFn = (...args: unknown[]) => { fn.q!.push(args); };
  fn.q = [];
  fn.ns = {};
  fn.loaded = true;
  window.Cal = fn;
  const script = document.createElement('script');
  script.async = true;
  script.src = EMBED_JS;
  document.head.appendChild(script);
  return fn;
}

export default function BookingCalendar() {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    if (!box.current || box.current.childElementCount) return;
    const Cal = cal();
    Cal('init', { origin: 'https://app.cal.com' });
    Cal('inline', { elementOrSelector: box.current, calLink: CAL_LINK, config: { layout: 'month_view', theme: 'light' } });
    Cal('ui', {
      theme: 'light', layout: 'month_view', cssVarsPerTheme: { light: colours, dark: colours },
      hideEventTypeDetails: true, showTimezoneWhenEventDetailsHidden: true,
    });
    Cal('on', { action: 'linkReady', callback: () => setState('ready') });
    Cal('on', { action: 'linkFailed', callback: () => setState('failed') });
    Cal('on', { action: 'bookingSuccessfulV2', callback: () => track('booking_request') });
    const timer = window.setTimeout(() => setState(s => (s === 'loading' ? 'failed' : s)), 15000);
    return () => window.clearTimeout(timer);
  }, []);

  return <div className="book-cal">
    {state === 'loading' && <p className="book-note" role="status">Opening the calendar…</p>}
    {state === 'failed' && <p className="book-note" role="status">The calendar did not load here. <a href={`https://cal.com/${CAL_LINK}`}>Open it in a new page</a>.</p>}
    <div ref={box} />
    <noscript><p className="book-note"><a href={`https://cal.com/${CAL_LINK}`}>Open the calendar</a></p></noscript>
  </div>;
}
