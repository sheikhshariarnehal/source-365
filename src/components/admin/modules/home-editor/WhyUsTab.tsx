'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { IconArrowDown, IconArrowUp, IconPlus, IconTrash } from '@tabler/icons-react';
import { saveHomeWhyUsBundle } from '@/app/(admin)/admin/actions/home-sections';
import MediaUploader from '@/components/admin/MediaUploader';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import type { HomeWhyUsContent, HomeWhyUsFeatureItem, WhyUsMediaContent } from '@/lib/data/types';
import { ServiceIconPicker } from './IconPickerField';

interface WhyUsTabProps {
  initialData: HomeWhyUsContent;
  initialMedia: WhyUsMediaContent;
  onFeedback: (message: string, severity?: 'success' | 'error') => void;
  onSaved: () => void;
}

export default function WhyUsTab({
  initialData,
  initialMedia,
  onFeedback,
  onSaved,
}: WhyUsTabProps) {
  const [data, setData] = useState<HomeWhyUsContent>(initialData);
  const [media, setMedia] = useState<WhyUsMediaContent>(initialMedia);
  const [saving, setSaving] = useState(false);

  const updateFeature = (idx: number, patch: Partial<HomeWhyUsFeatureItem>) => {
    const next = [...data.features];
    next[idx] = { ...next[idx], ...patch };
    setData({ ...data, features: next });
  };

  const moveFeature = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.features.length) {return;}
    const next = [...data.features];
    [next[idx], next[target]] = [next[target], next[idx]];
    setData({ ...data, features: next });
  };

  const addFeature = () => {
    if (data.features.length >= 12) {return;}
    setData({
      ...data,
      features: [
        ...data.features,
        {
          id: `why-${Date.now()}`,
          icon_type: 'lucide',
          icon: 'sparkles',
          title: 'New Competitive Advantage',
          description: 'Explain why this advantage matters to clients.',
          side: data.features.length % 2 === 0 ? 'left' : 'right',
        },
      ],
    });
  };

  const removeFeature = (idx: number) => {
    if (data.features.length <= 1) {return;}
    setData({ ...data, features: data.features.filter((_, i) => i !== idx) });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveHomeWhyUsBundle(data, media);
      onFeedback('Why Source 365 section & media updated.');
      onSaved();
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save Why Source 365 section.', 'error');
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
            rows={2}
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

      <Typography variant="h6">Center Showcase Media</Typography>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Media Type</CustomFormLabel>
          <RadioGroup
            row
            value={media.media_type}
            onChange={(e) => setMedia({ ...media, media_type: e.target.value as 'image' | 'video' })}>
            <FormControlLabel value="image" control={<Radio />} label="Image" />
            <FormControlLabel value="video" control={<Radio />} label="Video (MP4 / WebM)" />
          </RadioGroup>
          <CustomFormLabel>Accessible Alt / Caption</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={media.alt_text}
            onChange={(e) => setMedia({ ...media, alt_text: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <MediaUploader
            label={media.media_type === 'video' ? 'Showcase Video File / URL' : 'Showcase Image'}
            value={media.media_url}
            onChange={(url) => setMedia({ ...media, media_url: url })}
            bucket={media.media_type === 'video' ? 'videos' : 'images'}
            folder="why-us"
          />
          {media.media_type === 'video' && (
            <Box mt={2}>
              <MediaUploader
                label="Video Poster Image"
                value={media.poster_url}
                onChange={(url) => setMedia({ ...media, poster_url: url })}
                bucket="images"
                folder="why-us"
              />
            </Box>
          )}
        </Grid>
      </Grid>

      <Divider />

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Feature Highlights ({data.features.length}/12)</Typography>
        <Button
          variant="outlined"
          size="small"
          disabled={data.features.length >= 12}
          startIcon={<IconPlus size={16} />}
          onClick={addFeature}>
          Add Feature
        </Button>
      </Stack>

      <Stack spacing={2}>
        {data.features.map((feat, idx) => (
          <Box
            key={feat.id}
            sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="subtitle2" fontWeight={600}>
                #{idx + 1} — {feat.title || 'Untitled Feature'} ({feat.side})
              </Typography>
              <Stack direction="row" spacing={0.5}>
                <IconButton size="small" disabled={idx === 0} onClick={() => moveFeature(idx, -1)}>
                  <IconArrowUp size={16} />
                </IconButton>
                <IconButton
                  size="small"
                  disabled={idx === data.features.length - 1}
                  onClick={() => moveFeature(idx, 1)}>
                  <IconArrowDown size={16} />
                </IconButton>
                <IconButton
                  size="small"
                  color="error"
                  disabled={data.features.length <= 1}
                  onClick={() => removeFeature(idx)}>
                  <IconTrash size={16} />
                </IconButton>
              </Stack>
            </Stack>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 5 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Title</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={feat.title}
                  onChange={(e) => updateFeature(idx, { title: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 2 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Column</CustomFormLabel>
                <CustomTextField
                  select
                  fullWidth
                  size="small"
                  value={feat.side}
                  onChange={(e) =>
                    updateFeature(idx, { side: e.target.value as 'left' | 'right' })
                  }>
                  <MenuItem value="left">Left</MenuItem>
                  <MenuItem value="right">Right</MenuItem>
                </CustomTextField>
              </Grid>
              <Grid size={{ xs: 12, md: 5 }}>
                <ServiceIconPicker
                  iconType={feat.icon_type}
                  icon={feat.icon}
                  allowSvg={false}
                  onChangeType={(nextType) => {
                    if (nextType === 'shape' || nextType === 'lucide') {
                      updateFeature(idx, { icon_type: nextType });
                    }
                  }}
                  onChangeIcon={(nextIcon) => updateFeature(idx, { icon: nextIcon })}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Description</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  multiline
                  rows={2}
                  value={feat.description}
                  onChange={(e) => updateFeature(idx, { description: e.target.value })}
                />
              </Grid>
            </Grid>
          </Box>
        ))}
      </Stack>

      <Box>
        <Button variant="contained" color="primary" disabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save Why Source 365'}
        </Button>
      </Box>
    </Stack>
  );
}
