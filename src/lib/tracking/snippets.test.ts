import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DEFAULT_TRACKING_SETTINGS, resolveActiveTracking } from './config';
import {
  buildConsentDefaultScript,
  buildCustomPageTrackingSnippets,
  buildGtagInitScript,
  buildGtmHeadScript,
  buildMetaPixelInitScript,
} from './snippets';

describe('tracking snippets seam', () => {
  it('generates a single shared gtag.js init script for GA4 and Google Ads together', () => {
    const active = resolveActiveTracking(
      {
        ...DEFAULT_TRACKING_SETTINGS,
        ga4: { enabled: true, measurement_id: 'G-ABCD1234EF' },
        google_ads: {
          enabled: true,
          conversion_id: 'AW-1122334455',
          lead_conversion_label: 'LeadLbl',
          whatsapp_conversion_label: '',
        },
        enable_in_dev: true,
      },
      { isProduction: false },
    );

    const script = buildGtagInitScript(active);
    assert.match(script, /gtag\('config','G-ABCD1234EF',\{debug_mode:true\}\)/);
    assert.match(script, /gtag\('config','AW-1122334455'\)/);
  });

  it('generates Consent Mode v2 default denied script when consent mode is enabled', () => {
    const script = buildConsentDefaultScript();
    assert.match(script, /gtag\('consent','default'/);
    assert.match(script, /analytics_storage:'denied'/);
    assert.match(script, /ad_storage:'denied'/);
    assert.match(script, /ad_user_data:'denied'/);
    assert.match(script, /ad_personalization:'denied'/);
  });

  it('generates GTM head script and Meta Pixel script with validated IDs', () => {
    const gtmScript = buildGtmHeadScript('GTM-XYZ9876');
    assert.match(gtmScript, /GTM-XYZ9876/);
    assert.match(gtmScript, /googletagmanager\.com\/gtm\.js/);

    const metaImmediate = buildMetaPixelInitScript('123456789012345', { waitForConsent: false });
    assert.match(metaImmediate, /fbq\('init','123456789012345'\)/);
    assert.match(metaImmediate, /fbq\('track','PageView'\)/);

    const metaRevoked = buildMetaPixelInitScript('123456789012345', { waitForConsent: true });
    assert.match(metaRevoked, /fbq\('consent','revoke'\)/);
  });

  it('returns empty snippets for Custom Pages when inject_custom_pages is false or no tags are active', () => {
    const disabled = buildCustomPageTrackingSnippets(
      {
        ...DEFAULT_TRACKING_SETTINGS,
        gtm: { enabled: true, container_id: 'GTM-ABC1234' },
        inject_custom_pages: false,
      },
      { isProduction: true },
    );
    assert.equal(disabled.headHtml, '');
    assert.equal(disabled.bodyStartHtml, '');

    const noneActive = buildCustomPageTrackingSnippets(DEFAULT_TRACKING_SETTINGS, { isProduction: true });
    assert.equal(noneActive.headHtml, '');
    assert.equal(noneActive.bodyStartHtml, '');
  });

  it('builds complete head and bodyStart HTML snippets for Custom Pages with only one gtag.js script tag', () => {
    const out = buildCustomPageTrackingSnippets(
      {
        ...DEFAULT_TRACKING_SETTINGS,
        gtm: { enabled: true, container_id: 'GTM-ABC1234' },
        ga4: { enabled: true, measurement_id: 'G-ABCD1234EF' },
        google_ads: {
          enabled: true,
          conversion_id: 'AW-1122334455',
          lead_conversion_label: '',
          whatsapp_conversion_label: '',
        },
        meta_pixel: { enabled: true, pixel_id: '123456789012345' },
        inject_custom_pages: true,
      },
      { isProduction: true },
    );

    const gtagMatches = out.headHtml.match(/googletagmanager\.com\/gtag\/js/g) ?? [];
    assert.equal(gtagMatches.length, 1);
    assert.match(out.headHtml, /GTM-ABC1234/);
    assert.match(out.headHtml, /G-ABCD1234EF/);
    assert.match(out.headHtml, /AW-1122334455/);
    assert.match(out.headHtml, /123456789012345/);
    assert.match(out.bodyStartHtml, /googletagmanager\.com\/ns\.html\?id=GTM-ABC1234/);
    assert.match(out.bodyStartHtml, /facebook\.com\/tr\?id=123456789012345/);
    assert.match(out.headHtml, /whatsapp_click|wa\.me\//);
  });

  it('includes consent restoration and banner helper on Custom Pages when Consent Mode v2 is enabled', () => {
    const out = buildCustomPageTrackingSnippets(
      {
        ...DEFAULT_TRACKING_SETTINGS,
        ga4: { enabled: true, measurement_id: 'G-ABCD1234EF' },
        consent_mode_enabled: true,
        inject_custom_pages: true,
      },
      { isProduction: true },
    );

    assert.match(out.headHtml, /consent','default'/);
    assert.match(out.headHtml, /src365_tracking_consent_v1/);
    assert.match(out.headHtml, /consent','update'/);
  });
});
