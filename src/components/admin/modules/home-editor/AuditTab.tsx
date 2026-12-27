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
import { saveHomeAuditSection } from '@/app/(admin)/admin/actions/home-sections';
import MediaUploader from '@/components/admin/MediaUploader';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import type { HomeAuditChecklistItem, HomeAuditContent } from '@/lib/data/types';

interface AuditTabProps {
  initialData: HomeAuditContent;
  onFeedback: (message: string, severity?: 'success' | 'error') => void;
  onSaved: () => void;
}

export default function AuditTab({ initialData, onFeedback, onSaved }: AuditTabProps) {
  const [data, setData] = useState<HomeAuditContent>(initialData);
  const [saving, setSaving] = useState(false);

  const updateItem = (idx: number, patch: Partial<HomeAuditChecklistItem>) => {
    const next = [...data.checklist];
    next[idx] = { ...next[idx], ...patch };
    setData({ ...data, checklist: next });
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.checklist.length) {return;}
    const next = [...data.checklist];
    [next[idx], next[target]] = [next[target], next[idx]];
    setData({ ...data, checklist: next });
  };

  const addItem = () => {
    if (data.checklist.length >= 10) {return;}
    setData({
      ...data,
      checklist: [
        ...data.checklist,
        {
          id: `aud-${Date.now()}`,
          title: 'New Audit Check:',
          description: 'Explain what this audit deliverable uncovers.',
        },
      ],
    });
  };

  const removeItem = (idx: number) => {
    if (data.checklist.length <= 1) {return;}
    setData({ ...data, checklist: data.checklist.filter((_, i) => i !== idx) });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveHomeAuditSection(data);
      onFeedback('Digital Audit section updated and cache refreshed.');
      onSaved();
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save Digital Audit section.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 7 }}>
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
            rows={4}
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
          />
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomFormLabel>CTA Label</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={data.cta_label}
                onChange={(e) => setData({ ...data, cta_label: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomFormLabel>CTA Link</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={data.cta_href}
                onChange={(e) => setData({ ...data, cta_href: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomFormLabel>Phone Hotline Label</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={data.phone_label}
                onChange={(e) => setData({ ...data, phone_label: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomFormLabel>Phone Link (tel:...)</CustomFormLabel>
              <CustomTextField
                fullWidth
                value={data.phone_href}
                onChange={(e) => setData({ ...data, phone_href: e.target.value })}
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <MediaUploader
            label="Audit Section Illustration"
            value={data.image_url}
            onChange={(url) => setData({ ...data, image_url: url })}
            bucket="images"
            folder="audit"
          />
          <CustomFormLabel>Image Alt Text</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.image_alt}
            onChange={(e) => setData({ ...data, image_alt: e.target.value })}
          />
        </Grid>
      </Grid>

      <Divider />

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Checklist Items ({data.checklist.length}/10)</Typography>
        <Button
          variant="outlined"
          size="small"
          disabled={data.checklist.length >= 10}
          startIcon={<IconPlus size={16} />}
          onClick={addItem}>
          Add Checklist Item
        </Button>
      </Stack>

      <Stack spacing={2}>
        {data.checklist.map((item, idx) => (
          <Box
            key={item.id}
            sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
              <Typography variant="subtitle2" fontWeight={600}>
                Item #{idx + 1}
              </Typography>
              <Stack direction="row" spacing={0.5}>
                <IconButton size="small" disabled={idx === 0} onClick={() => moveItem(idx, -1)}>
                  <IconArrowUp size={16} />
                </IconButton>
                <IconButton
                  size="small"
                  disabled={idx === data.checklist.length - 1}
                  onClick={() => moveItem(idx, 1)}>
                  <IconArrowDown size={16} />
                </IconButton>
                <IconButton
                  size="small"
                  color="error"
                  disabled={data.checklist.length <= 1}
                  onClick={() => removeItem(idx)}>
                  <IconTrash size={16} />
                </IconButton>
              </Stack>
            </Stack>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 5 }}>
                <CustomTextField
                  fullWidth
                  size="small"
                  label="Bold Title"
                  value={item.title}
                  onChange={(e) => updateItem(idx, { title: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 7 }}>
                <CustomTextField
                  fullWidth
                  size="small"
                  label="Description"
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
          {saving ? 'Saving...' : 'Save Digital Audit Section'}
        </Button>
      </Box>
    </Stack>
  );
}
