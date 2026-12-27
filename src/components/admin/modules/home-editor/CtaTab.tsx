'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import { saveHomeCtaSection } from '@/app/(admin)/admin/actions/home-sections';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import type { HomeCtaContent } from '@/lib/data/types';

interface CtaTabProps {
  initialData: HomeCtaContent;
  onFeedback: (message: string, severity?: 'success' | 'error') => void;
  onSaved: () => void;
}

export default function CtaTab({ initialData, onFeedback, onSaved }: CtaTabProps) {
  const [data, setData] = useState<HomeCtaContent>(initialData);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveHomeCtaSection(data);
      onFeedback('Closing CTA section updated and cache refreshed.');
      onSaved();
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save Closing CTA section.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack spacing={3} maxWidth={840}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Section Heading</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.heading}
            onChange={(e) => setData({ ...data, heading: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Supporting Copy</CustomFormLabel>
          <CustomTextField
            fullWidth
            multiline
            rows={3}
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Primary CTA Label</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.primary_cta_label}
            onChange={(e) => setData({ ...data, primary_cta_label: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Primary CTA Link</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.primary_cta_href}
            onChange={(e) => setData({ ...data, primary_cta_href: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Secondary CTA Label</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.secondary_cta_label}
            onChange={(e) => setData({ ...data, secondary_cta_label: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Secondary CTA Link (e.g., WhatsApp URL)</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.secondary_cta_href}
            onChange={(e) => setData({ ...data, secondary_cta_href: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <FormControlLabel
            control={
              <Switch
                checked={data.secondary_open_new_tab}
                onChange={(e) => setData({ ...data, secondary_open_new_tab: e.target.checked })}
              />
            }
            label="Open secondary CTA in a new tab"
          />
        </Grid>
      </Grid>

      <Box>
        <Button variant="contained" color="primary" disabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save Closing CTA'}
        </Button>
      </Box>
    </Stack>
  );
}
