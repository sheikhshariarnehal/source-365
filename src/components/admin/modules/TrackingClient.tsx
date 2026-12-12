'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import {
  IconAlertTriangle,
  IconBrandGoogleAnalytics,
  IconBrandMeta,
  IconCheck,
  IconCode,
  IconExternalLink,
  IconLock,
  IconRadar2,
  IconRefresh,
  IconShieldCheck,
  IconTargetArrow,
} from '@tabler/icons-react';
import { saveTrackingSettings } from '@/app/(admin)/admin/actions/tracking';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import ParentCard from '@/components/admin/modernize/shared/ParentCard';
import type { AdminProfile } from '@/lib/supabase/auth';
import {
  getTrackingDiagnostics,
  type IntegrationStatus,
  resolveActiveTracking,
  type TrackingSettings,
} from '@/lib/tracking/config';

interface TrackingClientProps {
  initial: TrackingSettings;
  canEdit: boolean;
  adminRole: AdminProfile['role'];
  isProduction: boolean;
}

interface LiveVerifyCheck {
  label: string;
  expectedId: string;
  detected: boolean;
}

interface LiveVerifyResult {
  checkedAt: string;
  pageStatus: number;
  checks: LiveVerifyCheck[];
  pausedInDev: boolean;
}

function StatusChip({ status }: { status: IntegrationStatus }) {
  switch (status) {
    case 'connected':
      return <Chip size="small" color="success" label="Connected" icon={<IconCheck size={14} />} />;
    case 'invalid':
      return <Chip size="small" color="error" label="Invalid ID" icon={<IconAlertTriangle size={14} />} />;
    case 'incomplete':
      return <Chip size="small" color="warning" label="Missing ID" />;
    default:
      return <Chip size="small" variant="outlined" label="Disabled" />;
  }
}

export default function TrackingClient({
  initial,
  canEdit,
  adminRole,
  isProduction,
}: TrackingClientProps) {
  const router = useRouter();
  const [form, setForm] = useState<TrackingSettings>(initial);
  const [savedSnapshot, setSavedSnapshot] = useState<TrackingSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<FeedbackState>({
    open: false,
    message: '',
    severity: 'success',
  });
  const [verifying, setVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState<LiveVerifyResult | null>(null);

  const diagnostics = useMemo(() => getTrackingDiagnostics(form), [form]);
  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(form) !== JSON.stringify(savedSnapshot),
    [form, savedSnapshot],
  );

  const clearFieldError = (path: string) => {
    if (!fieldErrors[path]) {return;}
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[path];
      return next;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEdit) {return;}

    setSaving(true);
    setFieldErrors({});
    try {
      const result = await saveTrackingSettings(form);
      if (!result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setFeedback({
          open: true,
          message: result.error,
          severity: 'error',
        });
        return;
      }

      setForm(result.data);
      setSavedSnapshot(result.data);
      setFeedback({
        open: true,
        message: 'Tracking credentials saved and live website cache refreshed.',
        severity: 'success',
      });
      router.refresh();
    } catch (err) {
      setFeedback({
        open: true,
        message: err instanceof Error ? err.message : 'Failed to save tracking settings.',
        severity: 'error',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleVerifyLive = async () => {
    setVerifying(true);
    try {
      const active = resolveActiveTracking(savedSnapshot, { isProduction });
      const res = await fetch('/', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Homepage returned HTTP ${res.status}.`);
      }
      const html = await res.text();

      const targets: Array<{ label: string; expectedId: string | null }> = [
        { label: 'Google Tag Manager', expectedId: active.gtmId },
        { label: 'Google Analytics 4', expectedId: active.ga4Id },
        { label: 'Google Ads Tag', expectedId: active.googleAdsId },
        { label: 'Meta Pixel', expectedId: active.metaPixelId },
      ];

      const checks: LiveVerifyCheck[] = targets
        .filter((item): item is { label: string; expectedId: string } => Boolean(item.expectedId))
        .map((item) => ({
          label: item.label,
          expectedId: item.expectedId,
          detected: html.includes(item.expectedId),
        }));

      setVerifyResult({
        checkedAt: new Date().toLocaleTimeString(),
        pageStatus: res.status,
        checks,
        pausedInDev: !active.shouldFire,
      });
    } catch (err) {
      setFeedback({
        open: true,
        message: err instanceof Error ? err.message : 'Could not fetch live homepage for verification.',
        severity: 'error',
      });
    } finally {
      setVerifying(false);
    }
  };

  return (
    <PageContainer
      title="Tracking & Analytics — Source 365 Admin"
      description="Connect Google Tag Manager, Google Analytics 4, Google Ads, and Meta Pixel">
      <form onSubmit={handleSave}>
        <Stack spacing={3}>
          <ParentCard
            title="Tracking & Analytics Integrations"
            action={
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Chip
                  size="small"
                  color={diagnostics.connectedCount > 0 ? 'primary' : 'default'}
                  variant="outlined"
                  label={`${diagnostics.connectedCount} / 4 Connected`}
                />
                <Button
                  type="button"
                  variant="outlined"
                  color="secondary"
                  size="small"
                  startIcon={<IconRadar2 size={16} />}
                  onClick={handleVerifyLive}
                  disabled={verifying}>
                  {verifying ? 'Checking...' : 'Verify Live Tags'}
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={!canEdit || saving}>
                  {saving ? 'Saving...' : 'Save & Connect'}
                </Button>
              </Stack>
            }>
            <Stack spacing={2.5}>
              {!canEdit ? (
                <Alert severity="info" icon={<IconLock size={20} />}>
                  <AlertTitle>Read-Only Access ({adminRole})</AlertTitle>
                  Only <strong>Super Admins</strong> can modify tracking credentials and script injection settings.
                </Alert>
              ) : null}

              {diagnostics.hasDoubleTrackingRisk ? (
                <Alert severity="warning">
                  <AlertTitle>Possible Double-Tracking Detected</AlertTitle>
                  Google Tag Manager is enabled alongside direct{' '}
                  <strong>{diagnostics.overlappingDirectTags.join(', ')}</strong>. If those tags are already firing
                  inside your GTM container, disable the direct integration(s) below to avoid duplicate pageviews and
                  conversion events.
                </Alert>
              ) : null}

              {!isProduction && !form.enable_in_dev ? (
                <Alert severity="info">
                  Tracking tags are automatically paused in non-production environments to protect live analytics. Turn
                  on <strong>Enable in Development / GA4 Debug Mode</strong> below when testing locally.
                </Alert>
              ) : null}

              {verifyResult ? (
                <Alert
                  severity={
                    verifyResult.pausedInDev
                      ? 'info'
                      : verifyResult.checks.length === 0
                        ? 'warning'
                        : verifyResult.checks.every((c) => c.detected)
                          ? 'success'
                          : 'warning'
                  }
                  action={
                    <Button
                      size="small"
                      color="inherit"
                      component="a"
                      href="https://tagassistant.google.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<IconExternalLink size={14} />}>
                      Tag Assistant
                    </Button>
                  }>
                  <AlertTitle>
                    Live Homepage Check (HTTP {verifyResult.pageStatus} at {verifyResult.checkedAt})
                  </AlertTitle>
                  {hasUnsavedChanges ? (
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      Note: Verification checks your <strong>saved</strong> configuration. Click{' '}
                      <strong>Save &amp; Connect</strong> first to test unsaved edits.
                    </Typography>
                  ) : null}
                  {verifyResult.pausedInDev ? (
                    <Typography variant="body2">
                      Tags are currently paused in development mode. Enable &ldquo;Development / GA4 Debug Mode&rdquo;
                      and save to verify tags on localhost.
                    </Typography>
                  ) : verifyResult.checks.length === 0 ? (
                    <Typography variant="body2">
                      No integrations are currently enabled in saved settings.
                    </Typography>
                  ) : (
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 0.5 }}>
                      {verifyResult.checks.map((check) => (
                        <Chip
                          key={check.label}
                          size="small"
                          color={check.detected ? 'success' : 'error'}
                          label={`${check.label} (${check.expectedId}): ${
                            check.detected ? 'Detected in HTML' : 'Not detected'
                          }`}
                        />
                      ))}
                    </Stack>
                  )}
                </Alert>
              ) : null}

              <Grid container spacing={3}>
                {/* Google Tag Manager */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <DashboardCard
                    title="Google Tag Manager"
                    subtitle="Container-managed tags and dataLayer events"
                    action={
                      <Stack direction="row" spacing={1} alignItems="center">
                        <StatusChip status={diagnostics.statuses.gtm} />
                        <Switch
                          checked={form.gtm.enabled}
                          disabled={!canEdit}
                          onChange={(e) => {
                            clearFieldError('gtm.container_id');
                            setForm({
                              ...form,
                              gtm: { ...form.gtm, enabled: e.target.checked },
                            });
                          }}
                          inputProps={{ 'aria-label': 'Enable Google Tag Manager' }}
                        />
                      </Stack>
                    }>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                        <IconCode size={18} />
                        <Typography variant="caption" color="textSecondary">
                          Injects GTM head script + body noscript iframe on public pages.
                        </Typography>
                      </Stack>
                      <CustomFormLabel htmlFor="gtm-container-id">GTM Container ID</CustomFormLabel>
                      <CustomTextField
                        id="gtm-container-id"
                        fullWidth
                        placeholder="GTM-XXXXXXX"
                        disabled={!canEdit}
                        value={form.gtm.container_id}
                        error={Boolean(fieldErrors['gtm.container_id'])}
                        helperText={
                          fieldErrors['gtm.container_id'] ||
                          'Found in Google Tag Manager workspace header (starts with GTM-).'
                        }
                        onChange={(e) => {
                          clearFieldError('gtm.container_id');
                          setForm({
                            ...form,
                            gtm: { ...form.gtm, container_id: e.target.value },
                          });
                        }}
                      />
                    </Box>
                  </DashboardCard>
                </Grid>

                {/* Google Analytics 4 */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <DashboardCard
                    title="Google Analytics 4"
                    subtitle="Traffic, engagement, and conversion reporting"
                    action={
                      <Stack direction="row" spacing={1} alignItems="center">
                        <StatusChip status={diagnostics.statuses.ga4} />
                        <Switch
                          checked={form.ga4.enabled}
                          disabled={!canEdit}
                          onChange={(e) => {
                            clearFieldError('ga4.measurement_id');
                            setForm({
                              ...form,
                              ga4: { ...form.ga4, enabled: e.target.checked },
                            });
                          }}
                          inputProps={{ 'aria-label': 'Enable Google Analytics 4' }}
                        />
                      </Stack>
                    }>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                        <IconBrandGoogleAnalytics size={18} />
                        <Typography variant="caption" color="textSecondary">
                          Shares a single gtag.js loader with Google Ads to keep page load fast.
                        </Typography>
                      </Stack>
                      <CustomFormLabel htmlFor="ga4-measurement-id">GA4 Measurement ID</CustomFormLabel>
                      <CustomTextField
                        id="ga4-measurement-id"
                        fullWidth
                        placeholder="G-XXXXXXXXXX"
                        disabled={!canEdit}
                        value={form.ga4.measurement_id}
                        error={Boolean(fieldErrors['ga4.measurement_id'])}
                        helperText={
                          fieldErrors['ga4.measurement_id'] ||
                          'Admin → Data Streams → Web Stream Details (starts with G-).'
                        }
                        onChange={(e) => {
                          clearFieldError('ga4.measurement_id');
                          setForm({
                            ...form,
                            ga4: { ...form.ga4, measurement_id: e.target.value },
                          });
                        }}
                      />
                    </Box>
                  </DashboardCard>
                </Grid>

                {/* Google Ads Tag (Google Pixel) */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <DashboardCard
                    title="Google Ads Tag (Google Pixel)"
                    subtitle="Remarketing & conversion tracking for Google Ads"
                    action={
                      <Stack direction="row" spacing={1} alignItems="center">
                        <StatusChip status={diagnostics.statuses.google_ads} />
                        <Switch
                          checked={form.google_ads.enabled}
                          disabled={!canEdit}
                          onChange={(e) => {
                            clearFieldError('google_ads.conversion_id');
                            setForm({
                              ...form,
                              google_ads: { ...form.google_ads, enabled: e.target.checked },
                            });
                          }}
                          inputProps={{ 'aria-label': 'Enable Google Ads Tag' }}
                        />
                      </Stack>
                    }>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                        <IconTargetArrow size={18} />
                        <Typography variant="caption" color="textSecondary">
                          Add optional conversion labels to report Consultation Inquiry and WhatsApp conversions.
                        </Typography>
                      </Stack>
                      <CustomFormLabel htmlFor="google-ads-id">Google Ads Conversion ID</CustomFormLabel>
                      <CustomTextField
                        id="google-ads-id"
                        fullWidth
                        placeholder="AW-1234567890"
                        disabled={!canEdit}
                        value={form.google_ads.conversion_id}
                        error={Boolean(fieldErrors['google_ads.conversion_id'])}
                        helperText={
                          fieldErrors['google_ads.conversion_id'] ||
                          'Google Ads → Tools → Tag setup (starts with AW-).'
                        }
                        onChange={(e) => {
                          clearFieldError('google_ads.conversion_id');
                          setForm({
                            ...form,
                            google_ads: { ...form.google_ads, conversion_id: e.target.value },
                          });
                        }}
                      />

                      <Grid container spacing={2} sx={{ mt: 0.5 }}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <CustomFormLabel htmlFor="ads-lead-label">Lead Conversion Label (Optional)</CustomFormLabel>
                          <CustomTextField
                            id="ads-lead-label"
                            fullWidth
                            size="small"
                            placeholder="AbCdEf12345"
                            disabled={!canEdit}
                            value={form.google_ads.lead_conversion_label}
                            error={Boolean(fieldErrors['google_ads.lead_conversion_label'])}
                            helperText={
                              fieldErrors['google_ads.lead_conversion_label'] ||
                              'Fired on Consultation Inquiry submit.'
                            }
                            onChange={(e) => {
                              clearFieldError('google_ads.lead_conversion_label');
                              setForm({
                                ...form,
                                google_ads: {
                                  ...form.google_ads,
                                  lead_conversion_label: e.target.value,
                                },
                              });
                            }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <CustomFormLabel htmlFor="ads-wa-label">
                            WhatsApp Conversion Label (Optional)
                          </CustomFormLabel>
                          <CustomTextField
                            id="ads-wa-label"
                            fullWidth
                            size="small"
                            placeholder="XyZ98765432"
                            disabled={!canEdit}
                            value={form.google_ads.whatsapp_conversion_label}
                            error={Boolean(fieldErrors['google_ads.whatsapp_conversion_label'])}
                            helperText={
                              fieldErrors['google_ads.whatsapp_conversion_label'] ||
                              'Fired on WhatsApp CTA click.'
                            }
                            onChange={(e) => {
                              clearFieldError('google_ads.whatsapp_conversion_label');
                              setForm({
                                ...form,
                                google_ads: {
                                  ...form.google_ads,
                                  whatsapp_conversion_label: e.target.value,
                                },
                              });
                            }}
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  </DashboardCard>
                </Grid>

                {/* Meta (Facebook) Pixel */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <DashboardCard
                    title="Meta (Facebook) Pixel"
                    subtitle="Optional Meta Ads attribution and retargeting"
                    action={
                      <Stack direction="row" spacing={1} alignItems="center">
                        <StatusChip status={diagnostics.statuses.meta_pixel} />
                        <Switch
                          checked={form.meta_pixel.enabled}
                          disabled={!canEdit}
                          onChange={(e) => {
                            clearFieldError('meta_pixel.pixel_id');
                            setForm({
                              ...form,
                              meta_pixel: { ...form.meta_pixel, enabled: e.target.checked },
                            });
                          }}
                          inputProps={{ 'aria-label': 'Enable Meta Pixel' }}
                        />
                      </Stack>
                    }>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                        <IconBrandMeta size={18} />
                        <Typography variant="caption" color="textSecondary">
                          Tracks PageView (including SPA route transitions), Lead, and Contact clicks.
                        </Typography>
                      </Stack>
                      <CustomFormLabel htmlFor="meta-pixel-id">Meta Pixel ID</CustomFormLabel>
                      <CustomTextField
                        id="meta-pixel-id"
                        fullWidth
                        placeholder="123456789012345"
                        disabled={!canEdit}
                        value={form.meta_pixel.pixel_id}
                        error={Boolean(fieldErrors['meta_pixel.pixel_id'])}
                        helperText={
                          fieldErrors['meta_pixel.pixel_id'] ||
                          'Meta Events Manager → Data Sources → Pixel ID (10–20 digits).'
                        }
                        onChange={(e) => {
                          clearFieldError('meta_pixel.pixel_id');
                          setForm({
                            ...form,
                            meta_pixel: { ...form.meta_pixel, pixel_id: e.target.value },
                          });
                        }}
                      />
                    </Box>
                  </DashboardCard>
                </Grid>
              </Grid>
            </Stack>
          </ParentCard>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 7 }}>
              <DashboardCard
                title="Delivery, Privacy & Testing Controls"
                subtitle="Applies across public website routes and standalone Custom Pages (never /admin)">
                <Stack spacing={2} divider={<Divider flexItem />}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={form.inject_custom_pages}
                        disabled={!canEdit}
                        onChange={(e) =>
                          setForm({ ...form, inject_custom_pages: e.target.checked })
                        }
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="subtitle2">Inject tags on Custom Pages (/&lt;slug&gt;)</Typography>
                        <Typography variant="caption" color="textSecondary">
                          Automatically includes active tags in standalone HTML landing pages served at root slugs
                          (admin Live Preview stays excluded).
                        </Typography>
                      </Box>
                    }
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        checked={form.consent_mode_enabled}
                        disabled={!canEdit}
                        onChange={(e) =>
                          setForm({ ...form, consent_mode_enabled: e.target.checked })
                        }
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="subtitle2">
                          Cookie Consent Banner &amp; Google Consent Mode v2
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          Off by default so tags fire immediately. Enable when targeting EU/UK visitors to default
                          analytics/ad storage to denied until accepted.
                        </Typography>
                      </Box>
                    }
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        checked={form.enable_in_dev}
                        disabled={!canEdit}
                        onChange={(e) => setForm({ ...form, enable_in_dev: e.target.checked })}
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="subtitle2">Enable in Development / GA4 Debug Mode</Typography>
                        <Typography variant="caption" color="textSecondary">
                          Allows enabled tags to fire on localhost and activates GA4 <code>debug_mode</code> for
                          DebugView &amp; Tag Assistant verification.
                        </Typography>
                      </Box>
                    }
                  />
                </Stack>
              </DashboardCard>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <DashboardCard
                title="Automatic Event Wiring"
                subtitle="Dispatched automatically to connected platforms"
                action={<IconShieldCheck size={20} />}>
                <Stack spacing={1.5}>
                  <Box>
                    <Typography variant="subtitle2">SPA Pageviews</Typography>
                    <Typography variant="caption" color="textSecondary">
                      Pushes <code>page_view</code> to GTM <code>dataLayer</code> and <code>PageView</code> to Meta
                      Pixel on route changes (GA4 Enhanced Measurement tracks history natively).
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="subtitle2">Consultation Inquiry Submit</Typography>
                    <Typography variant="caption" color="textSecondary">
                      Fires GA4 &amp; GTM <code>generate_lead</code>, Meta Pixel <code>Lead</code>, and Google Ads lead
                      conversion (when label is set). Spam honeypot submissions are ignored.
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="subtitle2">WhatsApp, Phone &amp; Email CTAs</Typography>
                    <Typography variant="caption" color="textSecondary">
                      Detects clicks on <code>wa.me</code>, <code>tel:</code>, and <code>mailto:</code> links site-wide
                      and fires <code>whatsapp_click</code>, <code>phone_click</code>, <code>email_click</code>, Meta{' '}
                      <code>Contact</code>, and optional Google Ads WhatsApp conversion.
                    </Typography>
                  </Box>
                  {canEdit && hasUnsavedChanges ? (
                    <Box pt={1}>
                      <Button
                        type="button"
                        size="small"
                        variant="text"
                        startIcon={<IconRefresh size={15} />}
                        onClick={() => {
                          setForm(savedSnapshot);
                          setFieldErrors({});
                        }}>
                        Revert Unsaved Changes
                      </Button>
                    </Box>
                  ) : null}
                </Stack>
              </DashboardCard>
            </Grid>
          </Grid>
        </Stack>
      </form>

      <AdminFeedbackSnackbar
        feedback={feedback}
        onClose={() => setFeedback((f) => ({ ...f, open: false }))}
      />
    </PageContainer>
  );
}
