'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { IconArrowDown, IconArrowUp, IconPlus, IconTrash } from '@tabler/icons-react';
import { saveHomeServicesSection } from '@/app/(admin)/admin/actions/home-sections';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import type { HomeServiceItem, HomeServicesContent } from '@/lib/data/types';
import { ServiceIconPicker } from './IconPickerField';

interface ServicesTabProps {
  initialData: HomeServicesContent;
  onFeedback: (message: string, severity?: 'success' | 'error') => void;
  onSaved: () => void;
}

export default function ServicesTab({ initialData, onFeedback, onSaved }: ServicesTabProps) {
  const [data, setData] = useState<HomeServicesContent>(initialData);
  const [saving, setSaving] = useState(false);

  const updateItem = (idx: number, patch: Partial<HomeServiceItem>) => {
    const next = [...data.items];
    next[idx] = { ...next[idx], ...patch };
    setData({ ...data, items: next });
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.items.length) {return;}
    const next = [...data.items];
    [next[idx], next[target]] = [next[target], next[idx]];
    setData({ ...data, items: next });
  };

  const addItem = () => {
    setData({
      ...data,
      items: [
        ...data.items,
        {
          id: `svc-${Date.now()}`,
          icon_type: 'lucide',
          icon: 'sparkles',
          title: 'New Service',
          description: 'Describe what this service delivers and its measurable outcome.',
        },
      ],
    });
  };

  const removeItem = (idx: number) => {
    if (data.items.length <= 1) {return;}
    setData({ ...data, items: data.items.filter((_, i) => i !== idx) });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveHomeServicesSection(data);
      onFeedback('Services section updated and cache refreshed.');
      onSaved();
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save Services section.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 4 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Badge Label</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.badge}
            onChange={(e) => setData({ ...data, badge: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Section Heading</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.heading}
            onChange={(e) => setData({ ...data, heading: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Description</CustomFormLabel>
          <CustomTextField
            fullWidth
            multiline
            rows={3}
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomFormLabel sx={{ mt: 0 }}>CTA Label</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.cta_label}
            onChange={(e) => setData({ ...data, cta_label: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomFormLabel sx={{ mt: 0 }}>CTA Link</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.cta_href}
            onChange={(e) => setData({ ...data, cta_href: e.target.value })}
          />
        </Grid>
      </Grid>

      <Divider />

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Service Cards ({data.items.length})</Typography>
        <Button variant="outlined" size="small" startIcon={<IconPlus size={16} />} onClick={addItem}>
          Add Service Card
        </Button>
      </Stack>

      <Stack spacing={2}>
        {data.items.map((item, idx) => (
          <Box
            key={item.id}
            sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="subtitle2" fontWeight={600}>
                #{idx + 1} — {item.title || 'Untitled Service'}
              </Typography>
              <Stack direction="row" spacing={0.5}>
                <IconButton size="small" disabled={idx === 0} onClick={() => moveItem(idx, -1)}>
                  <IconArrowUp size={16} />
                </IconButton>
                <IconButton
                  size="small"
                  disabled={idx === data.items.length - 1}
                  onClick={() => moveItem(idx, 1)}>
                  <IconArrowDown size={16} />
                </IconButton>
                <IconButton
                  size="small"
                  color="error"
                  disabled={data.items.length <= 1}
                  onClick={() => removeItem(idx)}>
                  <IconTrash size={16} />
                </IconButton>
              </Stack>
            </Stack>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Title</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={item.title}
                  onChange={(e) => updateItem(idx, { title: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <ServiceIconPicker
                  iconType={item.icon_type}
                  icon={item.icon}
                  onChangeType={(nextType) => updateItem(idx, { icon_type: nextType })}
                  onChangeIcon={(nextIcon) => updateItem(idx, { icon: nextIcon })}
                  allowSvg
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Description</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  multiline
                  rows={2}
                  value={item.description}
                  onChange={(e) => updateItem(idx, { description: e.target.value })}
                />
              </Grid>
            </Grid>
          </Box>
        ))}
      </Stack>

      <Box>
        <Button variant="contained" color="primary" disabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save Services Section'}
        </Button>
      </Box>
    </Stack>
  );
}
