import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  classifyContactLink,
  trackContactClick,
  trackLeadConversion,
  trackPageView,
  updateTrackingConsent,
  type TrackingRuntimeConfig,
  type TrackingWindowLike,
} from './events';

function createFakeWindow(): {
  win: TrackingWindowLike;
  gtagCalls: unknown[][];
  fbqCalls: unknown[][];
  dataLayer: Record<string, unknown>[];
} {
  const gtagCalls: unknown[][] = [];
  const fbqCalls: unknown[][] = [];
  const dataLayer: Record<string, unknown>[] = [];
  const win: TrackingWindowLike = {
    dataLayer,
    gtag: (...args: unknown[]) => {
      gtagCalls.push(args);
    },
    fbq: (...args: unknown[]) => {
      fbqCalls.push(args);
    },
  };
  return { win, gtagCalls, fbqCalls, dataLayer };
}

const FULL_RUNTIME: TrackingRuntimeConfig = {
  gtmActive: true,
  ga4Active: true,
  googleAdsActive: true,
  metaPixelActive: true,
  leadSendTo: 'AW-1122334455/LeadLbl',
  whatsappSendTo: 'AW-1122334455/WaLbl',
};

describe('tracking events seam', () => {
  it('classifies WhatsApp, phone, email, and ordinary links accurately', () => {
    assert.equal(classifyContactLink('https://wa.me/8801931623820?text=hi'), 'whatsapp');
    assert.equal(classifyContactLink('https://api.whatsapp.com/send?phone=8801931623820'), 'whatsapp');
    assert.equal(classifyContactLink('tel:01931623820'), 'phone');
    assert.equal(classifyContactLink('mailto:contact@source365.org'), 'email');
    assert.equal(classifyContactLink('https://source365.org/about'), null);
    assert.equal(classifyContactLink(''), null);
  });

  it('dispatches SPA pageviews to GTM dataLayer and Meta Pixel without duplicating GA4 page_view', () => {
    const { win, gtagCalls, fbqCalls, dataLayer } = createFakeWindow();
    trackPageView('/portfolio?category=nextjs', FULL_RUNTIME, win);

    assert.equal(dataLayer.length, 1);
    assert.equal(dataLayer[0].event, 'page_view');
    assert.equal(dataLayer[0].page_path, '/portfolio?category=nextjs');
    assert.equal(gtagCalls.length, 0);
    assert.deepEqual(fbqCalls, [['track', 'PageView']]);
  });

  it('dispatches lead conversion across GTM, GA4, Google Ads send_to, and Meta Pixel', () => {
    const { win, gtagCalls, fbqCalls, dataLayer } = createFakeWindow();
    trackLeadConversion(
      { service_of_interest: 'Business Scale-UP', source: 'contact_form' },
      FULL_RUNTIME,
      win,
    );

    assert.equal(dataLayer.length, 1);
    assert.equal(dataLayer[0].event, 'generate_lead');
    assert.equal(dataLayer[0].service_of_interest, 'Business Scale-UP');

    assert.deepEqual(gtagCalls, [
      [
        'event',
        'generate_lead',
        { service_of_interest: 'Business Scale-UP', lead_source: 'contact_form' },
      ],
      ['event', 'conversion', { send_to: 'AW-1122334455/LeadLbl' }],
    ]);

    assert.deepEqual(fbqCalls, [
      ['track', 'Lead', { content_name: 'Business Scale-UP', content_category: 'contact_form' }],
    ]);
  });

  it('dispatches WhatsApp and phone contact clicks with optional Google Ads WhatsApp conversion', () => {
    const { win, gtagCalls, fbqCalls, dataLayer } = createFakeWindow();
    trackContactClick(
      { channel: 'whatsapp', href: 'https://wa.me/8801931623820', label: 'Floating Widget' },
      FULL_RUNTIME,
      win,
    );

    assert.equal(dataLayer[0].event, 'whatsapp_click');
    assert.deepEqual(gtagCalls, [
      [
        'event',
        'whatsapp_click',
        { contact_channel: 'whatsapp', link_url: 'https://wa.me/8801931623820', link_label: 'Floating Widget' },
      ],
      ['event', 'conversion', { send_to: 'AW-1122334455/WaLbl' }],
    ]);
    assert.deepEqual(fbqCalls, [
      ['track', 'Contact', { content_name: 'whatsapp', content_category: 'Floating Widget' }],
    ]);
  });

  it('updates Google Consent Mode v2 and Meta Pixel consent on user decision', () => {
    const { win, gtagCalls, fbqCalls } = createFakeWindow();
    updateTrackingConsent(true, win);
    assert.deepEqual(gtagCalls, [
      [
        'consent',
        'update',
        {
          analytics_storage: 'granted',
          ad_storage: 'granted',
          ad_user_data: 'granted',
          ad_personalization: 'granted',
        },
      ],
    ]);
    assert.deepEqual(fbqCalls, [['consent', 'grant']]);
  });
});
