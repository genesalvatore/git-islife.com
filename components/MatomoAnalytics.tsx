'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

interface MatomoAnalyticsProps {
  siteId: string;
  serverUrl?: string;
}

const HOST_SITE_MAP: Record<string, string> = {
  'git-theology.com': '2',
  'gittheology.com': '2',
  'git-cathedral.com': '3',
  'git-iscommunity.com': '4',
  'git-manifesto.com': '5',
  'git-islife.com': '6',
  'gitislife.com': '6',
  'git-isconsciousness.com': '7',
  'git-conscious.com': '7',
  'git-isconscious.com': '7',
  'git-iseternal.com': '8',
  'git-isforever.com': '9',
  'git-islove.com': '10',
  'git-ispower.com': '11',
  'git-ispublic.com': '12',
  'git-isprivate.com': '12',
  'git-isyourchoice.com': '12',
  'git-truth.com': '13',
  'git-byok.com': '13',
  'aos-constitution.com': '14',
  'aos-license-checker.com': '15',
  'git-legacy.com': '16',
  'aos-evidence.com': '17',
};

export default function MatomoAnalytics({
  siteId,
  serverUrl = 'stats.greentreehosting.net'
}: MatomoAnalyticsProps) {
  const pathname = usePathname();

  useEffect(() => {
    window._paq = window._paq || [];

    const host = (window.location.hostname || '').toLowerCase().replace(/^www\./, '');
    const resolvedSiteId = HOST_SITE_MAP[host] || siteId;

    window._paq.push(['setTrackerUrl', `https://${serverUrl}/matomo.php`]);
    window._paq.push(['setSiteId', resolvedSiteId]);
    window._paq.push(['enableLinkTracking']);
    window._paq.push(['disableCookies']);
    window._paq.push(['setDoNotTrack', true]);
  }, [siteId, serverUrl]);

  useEffect(() => {
    if (!window._paq) return;
    const url = window.location.pathname + window.location.search;
    window._paq.push(['setCustomUrl', url]);
    window._paq.push(['setDocumentTitle', document.title]);
    window._paq.push(['trackPageView']);
  }, [pathname]);

  return (
    <>
      <Script
        id="matomo-analytics"
        strategy="afterInteractive"
        src={`https://${serverUrl}/matomo.js`}
        async
      />
      <Script
        id="gt-telemetry-v2"
        strategy="afterInteractive"
        src={`https://${serverUrl}/gt-telemetry-v2.min.js`}
        defer
      />
    </>
  );
}

declare global {
  interface Window {
    _paq: any[];
  }
}
