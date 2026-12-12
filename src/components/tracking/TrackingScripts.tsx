'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import type { ActiveTrackingConfig } from '@/lib/tracking/config';
import {
  classifyContactLink,
  setTrackingRuntimeConfig,
  trackContactClick,
  trackPageView,
  type TrackingRuntimeConfig,
} from '@/lib/tracking/events';
import {
  buildConsentDefaultScript,
  buildGtagInitScript,
  buildGtmHeadScript,
  buildMetaPixelInitScript,
} from '@/lib/tracking/snippets';
import CookieConsentBanner from './CookieConsentBanner';

function RoutePageViewTracker({ runtimeConfig }: { runtimeConfig: TrackingRuntimeConfig }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPathRef = useRef<string | null>(null);

  useEffect(() => {
    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    // Initial page load already sends PageView from base scripts; track only actual route changes.
    if (lastPathRef.current === null) {
      lastPathRef.current = pagePath;
      return;
    }
    if (lastPathRef.current === pagePath) {
      return;
    }

    lastPathRef.current = pagePath;
    trackPageView(pagePath, runtimeConfig);
  }, [pathname, searchParams, runtimeConfig]);

  return null;
}

export default function TrackingScripts({ active }: { active: ActiveTrackingConfig }) {
  const runtimeConfig = useMemo<TrackingRuntimeConfig>(
    () => ({
      gtmActive: Boolean(active.gtmId),
      ga4Active: Boolean(active.ga4Id),
      googleAdsActive: Boolean(active.googleAdsId),
      metaPixelActive: Boolean(active.metaPixelId),
      leadSendTo: active.leadSendTo,
      whatsappSendTo: active.whatsappSendTo,
    }),
    [
      active.gtmId,
      active.ga4Id,
      active.googleAdsId,
      active.metaPixelId,
      active.leadSendTo,
      active.whatsappSendTo,
    ],
  );

  useEffect(() => {
    setTrackingRuntimeConfig(runtimeConfig);
  }, [runtimeConfig]);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) {return;}

      const href = anchor.getAttribute('href') || anchor.href;
      const channel = classifyContactLink(href);
      if (!channel) {return;}

      const label =
        anchor.getAttribute('aria-label') ||
        anchor.textContent?.trim().slice(0, 80) ||
        anchor.id ||
        channel;

      trackContactClick({ channel, href, label }, runtimeConfig);
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [runtimeConfig]);

  if (!active.shouldFire || !active.hasAnyActiveTag) {
    return null;
  }

  return (
    <>
      {active.consentModeEnabled && (active.gtmId || active.hasGtag) ? (
        <Script id="src365-consent-default" strategy="afterInteractive">
          {buildConsentDefaultScript()}
        </Script>
      ) : null}

      {active.hasGtag && active.primaryGtagId ? (
        <>
          <Script
            id="src365-gtag-js"
            src={`https://www.googletagmanager.com/gtag/js?id=${active.primaryGtagId}`}
            strategy="afterInteractive"
          />
          <Script id="src365-gtag-init" strategy="afterInteractive">
            {buildGtagInitScript(active)}
          </Script>
        </>
      ) : null}

      {active.gtmId ? (
        <>
          <Script id="src365-gtm-head" strategy="afterInteractive">
            {buildGtmHeadScript(active.gtmId)}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${active.gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : null}

      {active.metaPixelId ? (
        <>
          <Script id="src365-meta-pixel" strategy="afterInteractive">
            {buildMetaPixelInitScript(active.metaPixelId, {
              waitForConsent: active.consentModeEnabled,
            })}
          </Script>
          {!active.consentModeEnabled ? (
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: 'none' }}
                src={`https://www.facebook.com/tr?id=${active.metaPixelId}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          ) : null}
        </>
      ) : null}

      <Suspense fallback={null}>
        <RoutePageViewTracker runtimeConfig={runtimeConfig} />
      </Suspense>

      {active.consentModeEnabled ? <CookieConsentBanner /> : null}
    </>
  );
}
