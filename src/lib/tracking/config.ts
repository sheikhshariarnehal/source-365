import { z } from 'zod';

export const GTM_ID_PATTERN = /^GTM-[A-Z0-9]{4,20}$/;
export const GA4_ID_PATTERN = /^G-[A-Z0-9]{6,20}$/;
export const GOOGLE_ADS_ID_PATTERN = /^AW-[0-9]{6,20}$/;
export const CONVERSION_LABEL_PATTERN = /^[A-Za-z0-9_-]{4,64}$/;
export const META_PIXEL_ID_PATTERN = /^[0-9]{10,20}$/;

export interface TrackingSettings {
  gtm: {
    enabled: boolean;
    container_id: string;
  };
  ga4: {
    enabled: boolean;
    measurement_id: string;
  };
  google_ads: {
    enabled: boolean;
    conversion_id: string;
    lead_conversion_label: string;
    whatsapp_conversion_label: string;
  };
  meta_pixel: {
    enabled: boolean;
    pixel_id: string;
  };
  inject_custom_pages: boolean;
  consent_mode_enabled: boolean;
  enable_in_dev: boolean;
}

export const DEFAULT_TRACKING_SETTINGS: TrackingSettings = {
  gtm: {
    enabled: false,
    container_id: '',
  },
  ga4: {
    enabled: false,
    measurement_id: '',
  },
  google_ads: {
    enabled: false,
    conversion_id: '',
    lead_conversion_label: '',
    whatsapp_conversion_label: '',
  },
  meta_pixel: {
    enabled: false,
    pixel_id: '',
  },
  inject_custom_pages: true,
  consent_mode_enabled: false,
  enable_in_dev: false,
};

export interface ActiveTrackingConfig {
  shouldFire: boolean;
  debugMode: boolean;
  consentModeEnabled: boolean;
  gtmId: string | null;
  ga4Id: string | null;
  googleAdsId: string | null;
  leadSendTo: string | null;
  whatsappSendTo: string | null;
  metaPixelId: string | null;
  hasGtag: boolean;
  primaryGtagId: string | null;
  hasAnyActiveTag: boolean;
}

export type IntegrationStatus = 'connected' | 'disabled' | 'incomplete' | 'invalid';

export interface TrackingDiagnostics {
  statuses: {
    gtm: IntegrationStatus;
    ga4: IntegrationStatus;
    google_ads: IntegrationStatus;
    meta_pixel: IntegrationStatus;
  };
  connectedCount: number;
  hasDoubleTrackingRisk: boolean;
  overlappingDirectTags: string[];
}

function normalizeUpperId(value: unknown): string {
  return typeof value === 'string' ? value.trim().toUpperCase() : '';
}

function normalizeTrimmed(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Accepts either a bare label ("AbCdEf123") or a full send_to string ("AW-123456789/AbCdEf123")
 * and returns the bare label trimmed.
 */
function normalizeConversionLabel(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return '';
  }
  const slashIndex = trimmed.indexOf('/');
  if (slashIndex !== -1 && /^AW-[0-9]+$/i.test(trimmed.slice(0, slashIndex))) {
    return trimmed.slice(slashIndex + 1).trim();
  }
  return trimmed;
}

/**
 * Safely hydrates stored database JSON or raw form input into normalized TrackingSettings.
 * Never throws on partial or malformed records.
 */
export function parseTrackingSettings(raw: unknown): TrackingSettings {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const gtm = obj.gtm && typeof obj.gtm === 'object' ? (obj.gtm as Record<string, unknown>) : {};
  const ga4 = obj.ga4 && typeof obj.ga4 === 'object' ? (obj.ga4 as Record<string, unknown>) : {};
  const googleAds =
    obj.google_ads && typeof obj.google_ads === 'object' ? (obj.google_ads as Record<string, unknown>) : {};
  const metaPixel =
    obj.meta_pixel && typeof obj.meta_pixel === 'object' ? (obj.meta_pixel as Record<string, unknown>) : {};

  return {
    gtm: {
      enabled: Boolean(gtm.enabled),
      container_id: normalizeUpperId(gtm.container_id),
    },
    ga4: {
      enabled: Boolean(ga4.enabled),
      measurement_id: normalizeUpperId(ga4.measurement_id),
    },
    google_ads: {
      enabled: Boolean(googleAds.enabled),
      conversion_id: normalizeUpperId(googleAds.conversion_id),
      lead_conversion_label: normalizeConversionLabel(googleAds.lead_conversion_label),
      whatsapp_conversion_label: normalizeConversionLabel(googleAds.whatsapp_conversion_label),
    },
    meta_pixel: {
      enabled: Boolean(metaPixel.enabled),
      pixel_id: normalizeTrimmed(metaPixel.pixel_id),
    },
    inject_custom_pages:
      typeof obj.inject_custom_pages === 'boolean'
        ? obj.inject_custom_pages
        : DEFAULT_TRACKING_SETTINGS.inject_custom_pages,
    consent_mode_enabled: Boolean(obj.consent_mode_enabled),
    enable_in_dev: Boolean(obj.enable_in_dev),
  };
}

function validateProviderId(
  ctx: z.RefinementCtx,
  options: {
    enabled: boolean;
    value: string;
    pattern: RegExp;
    path: [string, string];
    invalidMessage: string;
    missingMessage: string;
  },
) {
  if (options.value && !options.pattern.test(options.value)) {
    ctx.addIssue({
      code: 'custom',
      path: options.path,
      message: options.invalidMessage,
    });
  }
  if (options.enabled && !options.value) {
    ctx.addIssue({
      code: 'custom',
      path: options.path,
      message: options.missingMessage,
    });
  }
}

const trackingSettingsSchema = z
  .object({
    gtm: z.object({
      enabled: z.boolean(),
      container_id: z.string(),
    }),
    ga4: z.object({
      enabled: z.boolean(),
      measurement_id: z.string(),
    }),
    google_ads: z.object({
      enabled: z.boolean(),
      conversion_id: z.string(),
      lead_conversion_label: z.string(),
      whatsapp_conversion_label: z.string(),
    }),
    meta_pixel: z.object({
      enabled: z.boolean(),
      pixel_id: z.string(),
    }),
    inject_custom_pages: z.boolean(),
    consent_mode_enabled: z.boolean(),
    enable_in_dev: z.boolean(),
  })
  .superRefine((data, ctx) => {
    validateProviderId(ctx, {
      enabled: data.gtm.enabled,
      value: data.gtm.container_id,
      pattern: GTM_ID_PATTERN,
      path: ['gtm', 'container_id'],
      invalidMessage: 'GTM Container ID must match GTM-XXXXXXX (alphanumeric).',
      missingMessage: 'Enter a valid GTM Container ID before enabling Google Tag Manager.',
    });

    validateProviderId(ctx, {
      enabled: data.ga4.enabled,
      value: data.ga4.measurement_id,
      pattern: GA4_ID_PATTERN,
      path: ['ga4', 'measurement_id'],
      invalidMessage: 'GA4 Measurement ID must match G-XXXXXXXXXX (alphanumeric).',
      missingMessage: 'Enter a valid GA4 Measurement ID before enabling Google Analytics 4.',
    });

    validateProviderId(ctx, {
      enabled: data.google_ads.enabled,
      value: data.google_ads.conversion_id,
      pattern: GOOGLE_ADS_ID_PATTERN,
      path: ['google_ads', 'conversion_id'],
      invalidMessage: 'Google Ads Conversion ID must match AW-1234567890 (digits only after AW-).',
      missingMessage: 'Enter a valid Google Ads Conversion ID before enabling Google Ads.',
    });

    if (
      data.google_ads.lead_conversion_label &&
      !CONVERSION_LABEL_PATTERN.test(data.google_ads.lead_conversion_label)
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['google_ads', 'lead_conversion_label'],
        message: 'Lead Conversion Label must contain only letters, digits, hyphens, or underscores.',
      });
    }
    if (
      data.google_ads.whatsapp_conversion_label &&
      !CONVERSION_LABEL_PATTERN.test(data.google_ads.whatsapp_conversion_label)
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['google_ads', 'whatsapp_conversion_label'],
        message: 'WhatsApp Conversion Label must contain only letters, digits, hyphens, or underscores.',
      });
    }

    validateProviderId(ctx, {
      enabled: data.meta_pixel.enabled,
      value: data.meta_pixel.pixel_id,
      pattern: META_PIXEL_ID_PATTERN,
      path: ['meta_pixel', 'pixel_id'],
      invalidMessage: 'Meta Pixel ID must be 10 to 20 digits.',
      missingMessage: 'Enter a valid Meta Pixel ID before enabling Meta Pixel.',
    });
  });

export type ValidateTrackingResult =
  | { ok: true; data: TrackingSettings }
  | { ok: false; error: string; fieldErrors: Record<string, string> };

/**
 * Validates and normalizes admin input before saving to Supabase.
 */
export function validateTrackingSettingsInput(input: unknown): ValidateTrackingResult {
  const normalized = parseTrackingSettings(input);
  const parsed = trackingSettingsSchema.safeParse(normalized);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join('.');
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid tracking settings.',
      fieldErrors,
    };
  }

  return { ok: true, data: parsed.data };
}

/**
 * Resolves only strictly validated, enabled IDs for runtime script injection.
 */
export function resolveActiveTracking(
  settings: TrackingSettings,
  options: { isProduction: boolean },
): ActiveTrackingConfig {
  const normalized = parseTrackingSettings(settings);
  const shouldFire = options.isProduction || normalized.enable_in_dev;
  const debugMode = !options.isProduction && normalized.enable_in_dev;

  if (!shouldFire) {
    return {
      shouldFire: false,
      debugMode: false,
      consentModeEnabled: normalized.consent_mode_enabled,
      gtmId: null,
      ga4Id: null,
      googleAdsId: null,
      leadSendTo: null,
      whatsappSendTo: null,
      metaPixelId: null,
      hasGtag: false,
      primaryGtagId: null,
      hasAnyActiveTag: false,
    };
  }

  const gtmId =
    normalized.gtm.enabled && GTM_ID_PATTERN.test(normalized.gtm.container_id)
      ? normalized.gtm.container_id
      : null;

  const ga4Id =
    normalized.ga4.enabled && GA4_ID_PATTERN.test(normalized.ga4.measurement_id)
      ? normalized.ga4.measurement_id
      : null;

  const googleAdsId =
    normalized.google_ads.enabled && GOOGLE_ADS_ID_PATTERN.test(normalized.google_ads.conversion_id)
      ? normalized.google_ads.conversion_id
      : null;

  const leadLabel =
    googleAdsId && CONVERSION_LABEL_PATTERN.test(normalized.google_ads.lead_conversion_label)
      ? normalized.google_ads.lead_conversion_label
      : null;

  const whatsappLabel =
    googleAdsId && CONVERSION_LABEL_PATTERN.test(normalized.google_ads.whatsapp_conversion_label)
      ? normalized.google_ads.whatsapp_conversion_label
      : null;

  const metaPixelId =
    normalized.meta_pixel.enabled && META_PIXEL_ID_PATTERN.test(normalized.meta_pixel.pixel_id)
      ? normalized.meta_pixel.pixel_id
      : null;

  const primaryGtagId = ga4Id ?? googleAdsId;
  const hasGtag = primaryGtagId !== null;
  const hasAnyActiveTag = Boolean(gtmId || hasGtag || metaPixelId);

  return {
    shouldFire: true,
    debugMode,
    consentModeEnabled: normalized.consent_mode_enabled,
    gtmId,
    ga4Id,
    googleAdsId,
    leadSendTo: googleAdsId && leadLabel ? `${googleAdsId}/${leadLabel}` : null,
    whatsappSendTo: googleAdsId && whatsappLabel ? `${googleAdsId}/${whatsappLabel}` : null,
    metaPixelId,
    hasGtag,
    primaryGtagId,
    hasAnyActiveTag,
  };
}

function getProviderStatus(
  enabled: boolean,
  id: string,
  pattern: RegExp,
  hasInvalidExtra = false,
): IntegrationStatus {
  if (hasInvalidExtra) {
    return 'invalid';
  }
  const trimmed = id.trim();
  if (trimmed && !pattern.test(trimmed)) {
    return 'invalid';
  }
  if (!enabled) {
    return 'disabled';
  }
  return trimmed ? 'connected' : 'incomplete';
}

export function getTrackingDiagnostics(settings: TrackingSettings): TrackingDiagnostics {
  const normalized = parseTrackingSettings(settings);

  const hasInvalidAdsLabels = Boolean(
    (normalized.google_ads.lead_conversion_label &&
      !CONVERSION_LABEL_PATTERN.test(normalized.google_ads.lead_conversion_label)) ||
      (normalized.google_ads.whatsapp_conversion_label &&
        !CONVERSION_LABEL_PATTERN.test(normalized.google_ads.whatsapp_conversion_label)),
  );

  const statuses = {
    gtm: getProviderStatus(normalized.gtm.enabled, normalized.gtm.container_id, GTM_ID_PATTERN),
    ga4: getProviderStatus(normalized.ga4.enabled, normalized.ga4.measurement_id, GA4_ID_PATTERN),
    google_ads: getProviderStatus(
      normalized.google_ads.enabled,
      normalized.google_ads.conversion_id,
      GOOGLE_ADS_ID_PATTERN,
      hasInvalidAdsLabels,
    ),
    meta_pixel: getProviderStatus(
      normalized.meta_pixel.enabled,
      normalized.meta_pixel.pixel_id,
      META_PIXEL_ID_PATTERN,
    ),
  };

  const overlappingDirectTags: string[] = [];
  if (statuses.gtm === 'connected') {
    if (statuses.ga4 === 'connected') {
      overlappingDirectTags.push('Google Analytics 4');
    }
    if (statuses.google_ads === 'connected') {
      overlappingDirectTags.push('Google Ads');
    }
    if (statuses.meta_pixel === 'connected') {
      overlappingDirectTags.push('Meta Pixel');
    }
  }

  const connectedCount = Object.values(statuses).filter((s) => s === 'connected').length;

  return {
    statuses,
    connectedCount,
    hasDoubleTrackingRisk: overlappingDirectTags.length > 0,
    overlappingDirectTags,
  };
}
