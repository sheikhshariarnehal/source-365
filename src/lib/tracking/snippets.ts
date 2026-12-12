import {
  type ActiveTrackingConfig,
  GA4_ID_PATTERN,
  GOOGLE_ADS_ID_PATTERN,
  GTM_ID_PATTERN,
  META_PIXEL_ID_PATTERN,
  type TrackingSettings,
  resolveActiveTracking,
} from './config';

export const CONSENT_STORAGE_KEY = 'src365_tracking_consent_v1';

export interface CustomPageTrackingSnippets {
  headHtml: string;
  bodyStartHtml: string;
}

export function buildConsentDefaultScript(): string {
  return [
    'window.dataLayer=window.dataLayer||[];',
    'window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};',
    "window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});",
  ].join('');
}

export function buildGtagInitScript(active: ActiveTrackingConfig): string {
  const lines: string[] = [
    'window.dataLayer=window.dataLayer||[];',
    'window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};',
    "window.gtag('js',new Date());",
  ];

  if (active.ga4Id && GA4_ID_PATTERN.test(active.ga4Id)) {
    if (active.debugMode) {
      lines.push(`window.gtag('config','${active.ga4Id}',{debug_mode:true});`);
    } else {
      lines.push(`window.gtag('config','${active.ga4Id}');`);
    }
  }

  if (active.googleAdsId && GOOGLE_ADS_ID_PATTERN.test(active.googleAdsId)) {
    lines.push(`window.gtag('config','${active.googleAdsId}');`);
  }

  return lines.join('');
}

export function buildGtmHeadScript(gtmId: string): string {
  if (!GTM_ID_PATTERN.test(gtmId)) {
    return '';
  }
  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`;
}

export function buildGtmNoScriptHtml(gtmId: string): string {
  if (!GTM_ID_PATTERN.test(gtmId)) {
    return '';
  }
  return `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;
}

export function buildMetaPixelInitScript(
  pixelId: string,
  options: { waitForConsent: boolean },
): string {
  if (!META_PIXEL_ID_PATTERN.test(pixelId)) {
    return '';
  }
  const bootstrap =
    "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');";
  const consentCall = options.waitForConsent ? "fbq('consent','revoke');" : '';
  return `${bootstrap}${consentCall}fbq('init','${pixelId}');fbq('track','PageView');`;
}

export function buildMetaPixelNoScriptHtml(pixelId: string): string {
  if (!META_PIXEL_ID_PATTERN.test(pixelId)) {
    return '';
  }
  return `<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1" alt="" /></noscript>`;
}

/**
 * Self-contained client helper injected on standalone Custom Pages to provide parity with
 * the main website: delegated WhatsApp/phone/email CTA click tracking and (when Consent Mode
 * is enabled) restoring/updating saved cookie consent with a minimal consent banner.
 */
export function buildCustomPageRuntimeScript(active: ActiveTrackingConfig): string {
  const cfg = JSON.stringify({
    gtm: Boolean(active.gtmId),
    ga4: Boolean(active.ga4Id),
    ads: Boolean(active.googleAdsId),
    meta: Boolean(active.metaPixelId),
    waSendTo: active.whatsappSendTo,
    consent: active.consentModeEnabled,
    key: CONSENT_STORAGE_KEY,
  });

  return `(function(c){function applyConsent(g){var s=g?'granted':'denied';if(typeof window.gtag==='function'){window.gtag('consent','update',{analytics_storage:s,ad_storage:s,ad_user_data:s,ad_personalization:s});}if(typeof window.fbq==='function'){window.fbq('consent',g?'grant':'revoke');}}if(c.consent){var saved=null;try{saved=window.localStorage.getItem(c.key);}catch(e){}if(saved==='granted'){applyConsent(true);}else if(saved!=='denied'){document.addEventListener('DOMContentLoaded',function(){var b=document.createElement('aside');b.setAttribute('aria-label','Cookie preferences');b.style.cssText='position:fixed;right:16px;bottom:16px;z-index:99998;max-width:420px;background:#fff;color:#111;border:1px solid #e5e7eb;border-radius:14px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.18);font:13px/1.45 system-ui,sans-serif';b.innerHTML='<div style="font-weight:600;margin-bottom:4px">Cookie &amp; Analytics Preferences</div><div style="opacity:.75;font-size:12px;margin-bottom:12px">We use analytics and advertising tags to measure campaign performance.</div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" data-c="0" style="padding:6px 12px;border-radius:999px;border:1px solid #d1d5db;background:#fff;cursor:pointer;font-size:12px">Essential Only</button><button type="button" data-c="1" style="padding:6px 12px;border-radius:999px;border:0;background:#111;color:#fff;cursor:pointer;font-size:12px;font-weight:600">Accept All</button></div>';b.addEventListener('click',function(ev){var btn=ev.target&&ev.target.closest?ev.target.closest('button[data-c]'):null;if(!btn)return;var g=btn.getAttribute('data-c')==='1';try{window.localStorage.setItem(c.key,g?'granted':'denied');}catch(e){}applyConsent(g);b.remove();});document.body.appendChild(b);});}}document.addEventListener('click',function(ev){var t=ev.target;var a=t&&t.closest?t.closest('a[href]'):null;if(!a)return;var href=a.getAttribute('href')||a.href||'';var h=href.trim().toLowerCase();var ch=h.indexOf('tel:')===0?'phone':h.indexOf('mailto:')===0?'email':(h.indexOf('https://wa.me/')===0||h.indexOf('http://wa.me/')===0||h.indexOf('https://api.whatsapp.com/')===0||h.indexOf('https://web.whatsapp.com/')===0||h.indexOf('whatsapp://')===0)?'whatsapp':null;if(!ch)return;var lbl=(a.getAttribute('aria-label')||(a.textContent||'').trim().slice(0,80)||a.id||ch);var name=ch+'_click';if(c.gtm){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:name,contact_channel:ch,link_url:href,link_label:lbl});}if(c.ga4&&typeof window.gtag==='function'){window.gtag('event',name,{contact_channel:ch,link_url:href,link_label:lbl});}if(ch==='whatsapp'&&c.ads&&c.waSendTo&&typeof window.gtag==='function'){window.gtag('event','conversion',{send_to:c.waSendTo});}if(c.meta&&typeof window.fbq==='function'){window.fbq('track','Contact',{content_name:ch,content_category:lbl});}},true);})(${cfg});`;
}

export function buildCustomPageTrackingSnippets(
  settings: TrackingSettings,
  options: { isProduction: boolean },
): CustomPageTrackingSnippets {
  if (!settings.inject_custom_pages) {
    return { headHtml: '', bodyStartHtml: '' };
  }

  const active = resolveActiveTracking(settings, options);
  if (!active.shouldFire || !active.hasAnyActiveTag) {
    return { headHtml: '', bodyStartHtml: '' };
  }

  const headParts: string[] = [];
  const bodyParts: string[] = [];

  if (active.consentModeEnabled && (active.gtmId || active.hasGtag)) {
    headParts.push(`<script>${buildConsentDefaultScript()}</script>`);
  }

  if (active.hasGtag && active.primaryGtagId) {
    headParts.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${active.primaryGtagId}"></script>`,
    );
    headParts.push(`<script>${buildGtagInitScript(active)}</script>`);
  }

  if (active.gtmId) {
    headParts.push(`<script>${buildGtmHeadScript(active.gtmId)}</script>`);
    bodyParts.push(buildGtmNoScriptHtml(active.gtmId));
  }

  if (active.metaPixelId) {
    headParts.push(
      `<script>${buildMetaPixelInitScript(active.metaPixelId, {
        waitForConsent: active.consentModeEnabled,
      })}</script>`,
    );
    if (!active.consentModeEnabled) {
      bodyParts.push(buildMetaPixelNoScriptHtml(active.metaPixelId));
    }
  }

  headParts.push(`<script>${buildCustomPageRuntimeScript(active)}</script>`);

  return {
    headHtml: headParts.join('\n'),
    bodyStartHtml: bodyParts.join('\n'),
  };
}
