export type ContactChannel = 'whatsapp' | 'phone' | 'email';

export interface TrackingRuntimeConfig {
  gtmActive: boolean;
  ga4Active: boolean;
  googleAdsActive: boolean;
  metaPixelActive: boolean;
  leadSendTo: string | null;
  whatsappSendTo: string | null;
}

export interface TrackingWindowLike {
  dataLayer?: Array<Record<string, unknown> | unknown[]>;
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  __src365TrackingConfig?: TrackingRuntimeConfig;
}

function getTargetWindow(win?: TrackingWindowLike): TrackingWindowLike | null {
  if (win) {return win;}
  if (typeof window !== 'undefined') {
    return window as unknown as TrackingWindowLike;
  }
  return null;
}

function resolveRuntimeConfig(
  config: TrackingRuntimeConfig | undefined,
  target: TrackingWindowLike | null,
): TrackingRuntimeConfig | null {
  return config ?? target?.__src365TrackingConfig ?? null;
}

export function setTrackingRuntimeConfig(
  config: TrackingRuntimeConfig,
  win?: TrackingWindowLike,
): void {
  const target = getTargetWindow(win);
  if (!target) {return;}
  target.__src365TrackingConfig = config;
}

export function classifyContactLink(href: string | null | undefined): ContactChannel | null {
  if (!href) {return null;}
  const normalized = href.trim().toLowerCase();
  if (!normalized) {return null;}
  if (normalized.startsWith('tel:')) {return 'phone';}
  if (normalized.startsWith('mailto:')) {return 'email';}
  if (
    normalized.startsWith('https://wa.me/') ||
    normalized.startsWith('http://wa.me/') ||
    normalized.startsWith('https://api.whatsapp.com/') ||
    normalized.startsWith('https://web.whatsapp.com/') ||
    normalized.startsWith('whatsapp://')
  ) {
    return 'whatsapp';
  }
  return null;
}

export function trackPageView(
  pagePath: string,
  config?: TrackingRuntimeConfig,
  win?: TrackingWindowLike,
): void {
  const target = getTargetWindow(win);
  const runtime = resolveRuntimeConfig(config, target);
  if (!target || !runtime) {return;}

  if (runtime.gtmActive) {
    target.dataLayer = target.dataLayer || [];
    target.dataLayer.push({
      event: 'page_view',
      page_path: pagePath,
    });
  }

  if (runtime.metaPixelActive && typeof target.fbq === 'function') {
    target.fbq('track', 'PageView');
  }
}

export function trackLeadConversion(
  payload: { service_of_interest?: string; source?: string },
  config?: TrackingRuntimeConfig,
  win?: TrackingWindowLike,
): void {
  const target = getTargetWindow(win);
  const runtime = resolveRuntimeConfig(config, target);
  if (!target || !runtime) {return;}

  const service = payload.service_of_interest?.trim() || 'General Inquiry';
  const source = payload.source?.trim() || 'contact_form';

  if (runtime.gtmActive) {
    target.dataLayer = target.dataLayer || [];
    target.dataLayer.push({
      event: 'generate_lead',
      service_of_interest: service,
      lead_source: source,
    });
  }

  if (runtime.ga4Active && typeof target.gtag === 'function') {
    target.gtag('event', 'generate_lead', {
      service_of_interest: service,
      lead_source: source,
    });
  }

  if (runtime.googleAdsActive && runtime.leadSendTo && typeof target.gtag === 'function') {
    target.gtag('event', 'conversion', {
      send_to: runtime.leadSendTo,
    });
  }

  if (runtime.metaPixelActive && typeof target.fbq === 'function') {
    target.fbq('track', 'Lead', {
      content_name: service,
      content_category: source,
    });
  }
}

export function trackContactClick(
  payload: { channel: ContactChannel; href: string; label?: string },
  config?: TrackingRuntimeConfig,
  win?: TrackingWindowLike,
): void {
  const target = getTargetWindow(win);
  const runtime = resolveRuntimeConfig(config, target);
  if (!target || !runtime) {return;}

  const eventName = `${payload.channel}_click`;
  const label = payload.label?.trim() || payload.channel;

  if (runtime.gtmActive) {
    target.dataLayer = target.dataLayer || [];
    target.dataLayer.push({
      event: eventName,
      contact_channel: payload.channel,
      link_url: payload.href,
      link_label: label,
    });
  }

  if (runtime.ga4Active && typeof target.gtag === 'function') {
    target.gtag('event', eventName, {
      contact_channel: payload.channel,
      link_url: payload.href,
      link_label: label,
    });
  }

  if (
    payload.channel === 'whatsapp' &&
    runtime.googleAdsActive &&
    runtime.whatsappSendTo &&
    typeof target.gtag === 'function'
  ) {
    target.gtag('event', 'conversion', {
      send_to: runtime.whatsappSendTo,
    });
  }

  if (runtime.metaPixelActive && typeof target.fbq === 'function') {
    target.fbq('track', 'Contact', {
      content_name: payload.channel,
      content_category: label,
    });
  }
}

export function updateTrackingConsent(granted: boolean, win?: TrackingWindowLike): void {
  const target = getTargetWindow(win);
  if (!target) {return;}

  const state = granted ? 'granted' : 'denied';
  const consentPayload = {
    analytics_storage: state,
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  };

  if (typeof target.gtag === 'function') {
    target.gtag('consent', 'update', consentPayload);
  } else if (Array.isArray(target.dataLayer)) {
    const pushGtagArgs = function () {
      // gtag.js requires the Arguments object pushed onto dataLayer, not a plain array.
      target.dataLayer!.push(arguments as unknown as Record<string, unknown>);
    } as (...args: unknown[]) => void;
    pushGtagArgs('consent', 'update', consentPayload);
  }

  if (typeof target.fbq === 'function') {
    target.fbq('consent', granted ? 'grant' : 'revoke');
  }
}
