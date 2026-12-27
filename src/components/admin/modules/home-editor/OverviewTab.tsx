'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { saveHomeOverviewSection } from '@/app/(admin)/admin/actions/home-sections';
import MediaUploader from '@/components/admin/MediaUploader';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import type { HomeOverviewContent } from '@/lib/data/types';

interface OverviewTabProps {
  initialData: HomeOverviewContent;
  onFeedback: (message: string, severity?: 'success' | 'error') => void;
  onSaved: () => void;
}

export default function OverviewTab({ initialData, onFeedback, onSaved }: OverviewTabProps) {
  const [data, setData] = useState<HomeOverviewContent>(initialData);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveHomeOverviewSection(data);
      onFeedback('About Overview section updated and cache refreshed.');
      onSaved();
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save About Overview section.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Section Heading</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.heading}
            onChange={(e) => setData({ ...data, heading: e.target.value })}
          />
          <CustomFormLabel>Description</CustomFormLabel>
          <CustomTextField
            fullWidth
            multiline
            rows={3}
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
          />
          <Grid container spacing={2}>
            <Grid size={{ xs: 6 }}>
              <CustomFormLabel>CTA Label</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={data.cta_label}
                onChange={(e) => setData({ ...data, cta_label: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <CustomFormLabel>CTA Link</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={data.cta_href}
                onChange={(e) => setData({ ...data, cta_href: e.target.value })}
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <MediaUploader
            label="Consultation Photo (Right Card)"
            value={data.photo_url}
            onChange={(url) => setData({ ...data, photo_url: url })}
            bucket="images"
            folder="overview"
          />
        </Grid>
      </Grid>

      <Divider />

      <Typography variant="h6">Trustpilot Rating Card</Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Rating</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.trustpilot.rating}
            onChange={(e) =>
              setData({ ...data, trustpilot: { ...data.trustpilot, rating: e.target.value } })
            }
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Out Of</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.trustpilot.out_of}
            onChange={(e) =>
              setData({ ...data, trustpilot: { ...data.trustpilot, out_of: e.target.value } })
            }
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Qualifier Text</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.trustpilot.qualifier}
            onChange={(e) =>
              setData({ ...data, trustpilot: { ...data.trustpilot, qualifier: e.target.value } })
            }
          />
        </Grid>
      </Grid>

      <Divider />

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">KPI Stat Cards ({data.stats.length}/6)</Typography>
        {data.stats.length < 6 && (
          <Button
            variant="outlined"
            size="small"
            startIcon={<IconPlus size={16} />}
            onClick={() =>
              setData({
                ...data,
                stats: [
                  ...data.stats,
                  { value: '10', suffix: '+', label: 'New Stat', sublabel: 'Supporting detail' },
                ],
              })
            }>
            Add Stat Card
          </Button>
        )}
      </Stack>

      <Grid container spacing={2}>
        {data.stats.map((st, idx) => (
          <Grid key={idx} size={{ xs: 12, md: 4 }}>
            <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
                <Typography variant="caption" color="text.secondary">
                  Stat #{idx + 1}
                </Typography>
                {data.stats.length > 1 && (
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() =>
                      setData({ ...data, stats: data.stats.filter((_, i) => i !== idx) })
                    }>
                    <IconTrash size={15} />
                  </IconButton>
                )}
              </Stack>
              <Stack direction="row" spacing={1}>
                <CustomTextField
                  label="Value"
                  size="small"
                  fullWidth
                  value={st.value}
                  onChange={(e) => {
                    const next = [...data.stats];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setData({ ...data, stats: next });
                  }}
                />
                <CustomTextField
                  label="Suffix"
                  size="small"
                  sx={{ width: 90 }}
                  value={st.suffix}
                  onChange={(e) => {
                    const next = [...data.stats];
                    next[idx] = { ...next[idx], suffix: e.target.value };
                    setData({ ...data, stats: next });
                  }}
                />
              </Stack>
              <CustomTextField
                fullWidth
                size="small"
                label="Label"
                value={st.label}
                sx={{ mt: 1.5 }}
                onChange={(e) => {
                  const next = [...data.stats];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setData({ ...data, stats: next });
                }}
              />
              <CustomTextField
                fullWidth
                size="small"
                label="Sublabel"
                value={st.sublabel || ''}
                sx={{ mt: 1.5 }}
                onChange={(e) => {
                  const next = [...data.stats];
                  next[idx] = { ...next[idx], sublabel: e.target.value };
                  setData({ ...data, stats: next });
                }}
              />
            </Box>
          </Grid>
        ))}
      </Grid>

      <Box>
        <Button variant="contained" color="primary" disabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save About Overview'}
        </Button>
      </Box>
    </Stack>
  );
}
