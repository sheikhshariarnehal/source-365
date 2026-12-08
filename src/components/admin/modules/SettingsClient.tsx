'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { saveSiteSection } from '@/app/(admin)/admin/actions/site-content';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import ParentCard from '@/components/admin/modernize/shared/ParentCard';
import type { SiteSettingsContent } from '@/lib/data/types';

export default function SettingsClient({ initial }: { initial: SiteSettingsContent }) {
  const router = useRouter();
  const [form, setForm] = useState<SiteSettingsContent>(initial);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSection('site_settings', form as unknown as Record<string, unknown>);
      setFeedback({ open: true, message: 'Settings saved and public Contact Us cache refreshed.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({
        open: true,
        message: err instanceof Error ? err.message : 'Save failed.',
        severity: 'error',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageContainer title="Settings — Source 365 Admin" description="Manage global contact and social settings">
      <form onSubmit={handleSave}>
        <ParentCard
          title="Contact & Social Settings"
          action={
            <Button type="submit" variant="contained" color="primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Settings'}
            </Button>
          }>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <CustomFormLabel>Office Address</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={form.office_address}
                onChange={(e) => setForm({ ...form, office_address: e.target.value })}
              />

              <CustomFormLabel>Official Email</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <CustomFormLabel>Phone Numbers Display</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={form.phones_display}
                onChange={(e) => setForm({ ...form, phones_display: e.target.value })}
              />

              <CustomFormLabel>Primary Phone Link (tel:)</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={form.primary_phone_href}
                onChange={(e) => setForm({ ...form, primary_phone_href: e.target.value })}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <CustomFormLabel>WhatsApp Number (digits with country code)</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={form.whatsapp_number}
                onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
              />

              <CustomFormLabel>Default WhatsApp Prefill Message</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={form.whatsapp_message}
                onChange={(e) => setForm({ ...form, whatsapp_message: e.target.value })}
              />

              <Stack spacing={1} mt={2}>
                <CustomFormLabel>Facebook URL</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={form.social_links.facebook || ''}
                  onChange={(e) =>
                    setForm({ ...form, social_links: { ...form.social_links, facebook: e.target.value } })
                  }
                />
                <CustomFormLabel>Instagram URL</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={form.social_links.instagram || ''}
                  onChange={(e) =>
                    setForm({ ...form, social_links: { ...form.social_links, instagram: e.target.value } })
                  }
                />
                <CustomFormLabel>LinkedIn URL</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={form.social_links.linkedin || ''}
                  onChange={(e) =>
                    setForm({ ...form, social_links: { ...form.social_links, linkedin: e.target.value } })
                  }
                />
              </Stack>
            </Grid>
          </Grid>
        </ParentCard>
      </form>
      <AdminFeedbackSnackbar feedback={feedback} onClose={() => setFeedback((f) => ({ ...f, open: false }))} />
    </PageContainer>
  );
}
