import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_TRACKING_SETTINGS,
  getTrackingDiagnostics,
  parseTrackingSettings,
  resolveActiveTracking,
  validateTrackingSettingsInput,
} from './config';

describe('tracking config seam', () => {
  it('returns safe defaults when raw database content is null or malformed', () => {
    assert.deepEqual(parseTrackingSettings(null), DEFAULT_TRACKING_SETTINGS);
    assert.deepEqual(parseTrackingSettings('bad-data'), DEFAULT_TRACKING_SETTINGS);
    assert.deepEqual(parseTrackingSettings({}), DEFAULT_TRACKING_SETTINGS);
  });

  it('normalizes and validates valid credentials for GTM, GA4, Google Ads, and Meta Pixel', () => {
    const result = validateTrackingSettingsInput({
      gtm: { enabled: true, container_id: '  gtm-ab12cd3  ' },
      ga4: { enabled: true, measurement_id: ' g-abc1234567 ' },
      google_ads: {
        enabled: true,
        conversion_id: ' aw-1234567890 ',
        lead_conversion_label: 'AW-1234567890/AbCdEf12345',
        whatsapp_conversion_label: ' XyZ98765 ',
      },
      meta_pixel: { enabled: true, pixel_id: ' 123456789012345 ' },
      inject_custom_pages: true,
      consent_mode_enabled: false,
      enable_in_dev: true,
    });

    assert.equal(result.ok, true);
    if (!result.ok) {return;}

    assert.equal(result.data.gtm.container_id, 'GTM-AB12CD3');
    assert.equal(result.data.ga4.measurement_id, 'G-ABC1234567');
    assert.equal(result.data.google_ads.conversion_id, 'AW-1234567890');
    assert.equal(result.data.google_ads.lead_conversion_label, 'AbCdEf12345');
    assert.equal(result.data.google_ads.whatsapp_conversion_label, 'XyZ98765');
    assert.equal(result.data.meta_pixel.pixel_id, '123456789012345');
  });

  it('rejects XSS payloads and malformed tracking IDs', () => {
    const badGtm = validateTrackingSettingsInput({
      ...DEFAULT_TRACKING_SETTINGS,
      gtm: { enabled: true, container_id: 'GTM-123"><script>alert(1)</script>' },
    });
    assert.equal(badGtm.ok, false);

    const badGa4 = validateTrackingSettingsInput({
      ...DEFAULT_TRACKING_SETTINGS,
      ga4: { enabled: true, measurement_id: 'UA-12345-1' },
    });
    assert.equal(badGa4.ok, false);

    const badAds = validateTrackingSettingsInput({
      ...DEFAULT_TRACKING_SETTINGS,
      google_ads: {
        enabled: true,
        conversion_id: 'AW-notdigits',
        lead_conversion_label: '',
        whatsapp_conversion_label: '',
      },
    });
    assert.equal(badAds.ok, false);

    const badMeta = validateTrackingSettingsInput({
      ...DEFAULT_TRACKING_SETTINGS,
      meta_pixel: { enabled: true, pixel_id: 'abc123' },
    });
    assert.equal(badMeta.ok, false);
  });

  it('requires a valid ID when an integration is enabled, but allows empty IDs when disabled', () => {
    const enabledEmpty = validateTrackingSettingsInput({
      ...DEFAULT_TRACKING_SETTINGS,
      ga4: { enabled: true, measurement_id: '' },
    });
    assert.equal(enabledEmpty.ok, false);

    const disabledEmpty = validateTrackingSettingsInput({
      ...DEFAULT_TRACKING_SETTINGS,
      ga4: { enabled: false, measurement_id: '' },
    });
    assert.equal(disabledEmpty.ok, true);
  });

  it('pauses tracking in development unless enable_in_dev is true, and activates GA4 debug mode in dev', () => {
    const settings = {
      ...DEFAULT_TRACKING_SETTINGS,
      ga4: { enabled: true, measurement_id: 'G-TEST123456' },
      enable_in_dev: false,
    };

    const devOff = resolveActiveTracking(settings, { isProduction: false });
    assert.equal(devOff.shouldFire, false);
    assert.equal(devOff.ga4Id, null);

    const devOn = resolveActiveTracking({ ...settings, enable_in_dev: true }, { isProduction: false });
    assert.equal(devOn.shouldFire, true);
    assert.equal(devOn.ga4Id, 'G-TEST123456');
    assert.equal(devOn.debugMode, true);

    const prod = resolveActiveTracking(settings, { isProduction: true });
    assert.equal(prod.shouldFire, true);
    assert.equal(prod.ga4Id, 'G-TEST123456');
    assert.equal(prod.debugMode, false);
  });

  it('shares a single primary gtag.js loader ID between GA4 and Google Ads and computes send_to targets', () => {
    const active = resolveActiveTracking(
      {
        ...DEFAULT_TRACKING_SETTINGS,
        ga4: { enabled: true, measurement_id: 'G-ABCD1234EF' },
        google_ads: {
          enabled: true,
          conversion_id: 'AW-9876543210',
          lead_conversion_label: 'LeadLabel_1',
          whatsapp_conversion_label: 'WaLabel-2',
        },
      },
      { isProduction: true },
    );

    assert.equal(active.hasGtag, true);
    assert.equal(active.primaryGtagId, 'G-ABCD1234EF');
    assert.equal(active.googleAdsId, 'AW-9876543210');
    assert.equal(active.leadSendTo, 'AW-9876543210/LeadLabel_1');
    assert.equal(active.whatsappSendTo, 'AW-9876543210/WaLabel-2');

    const adsOnly = resolveActiveTracking(
      {
        ...DEFAULT_TRACKING_SETTINGS,
        google_ads: {
          enabled: true,
          conversion_id: 'AW-9876543210',
          lead_conversion_label: '',
          whatsapp_conversion_label: '',
        },
      },
      { isProduction: true },
    );
    assert.equal(adsOnly.primaryGtagId, 'AW-9876543210');
    assert.equal(adsOnly.leadSendTo, null);
  });

  it('flags double-tracking risk when GTM is enabled alongside direct GA4, Google Ads, or Meta Pixel', () => {
    const diag = getTrackingDiagnostics({
      ...DEFAULT_TRACKING_SETTINGS,
      gtm: { enabled: true, container_id: 'GTM-ABC1234' },
      ga4: { enabled: true, measurement_id: 'G-ABCD1234EF' },
      meta_pixel: { enabled: true, pixel_id: '123456789012345' },
    });

    assert.equal(diag.hasDoubleTrackingRisk, true);
    assert.deepEqual(diag.overlappingDirectTags, ['Google Analytics 4', 'Meta Pixel']);
    assert.equal(diag.connectedCount, 3);
    assert.equal(diag.statuses.gtm, 'connected');
    assert.equal(diag.statuses.google_ads, 'disabled');
  });

  it('normalizes lowercase IDs and catches invalid Google Ads conversion labels in diagnostics', () => {
    const diag = getTrackingDiagnostics({
      ...DEFAULT_TRACKING_SETTINGS,
      gtm: { enabled: true, container_id: '  gtm-ab12cd3 ' },
      ga4: { enabled: true, measurement_id: 'g-abcd1234ef' },
      google_ads: {
        enabled: true,
        conversion_id: 'aw-1234567890',
        lead_conversion_label: 'bad label!',
        whatsapp_conversion_label: '',
      },
    });

    assert.equal(diag.statuses.gtm, 'connected');
    assert.equal(diag.statuses.ga4, 'connected');
    assert.equal(diag.statuses.google_ads, 'invalid');
  });
});
