'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { IconExternalLink, IconPlus, IconTrash } from '@tabler/icons-react';
import { saveHomeHeroSection } from '@/app/(admin)/admin/actions/home-sections';
import MediaUploader from '@/components/admin/MediaUploader';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import type { HomeHeroContent } from '@/lib/data/types';

interface HeroTabProps {
  initialData: HomeHeroContent;
  onFeedback: (message: string, severity?: 'success' | 'error') => void;
  onSaved: () => void;
}

export default function HeroTab({ initialData, onFeedback, onSaved }: HeroTabProps) {
  const [data, setData] = useState<HomeHeroContent>(initialData);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveHomeHeroSection(data);
      onFeedback('Hero section updated and cache refreshed.');
      onSaved();
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save Hero section.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Main Headline (H1)</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.heading}
            onChange={(e) => setData({ ...data, heading: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Subtitle / Value Proposition</CustomFormLabel>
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
          <CustomFormLabel sx={{ mt: 0 }}>Secondary CTA Link</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.secondary_cta_href}
            onChange={(e) => setData({ ...data, secondary_cta_href: e.target.value })}
          />
        </Grid>
      </Grid>

      <Divider />

      <Typography variant="h6">Trust Indicator &amp; Avatars</Typography>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 3 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Badge Count</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.trust_badge_count}
            onChange={(e) => setData({ ...data, trust_badge_count: e.target.value })}
            placeholder="365+"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 9 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Trust Title</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.trust_title}
            onChange={(e) => setData({ ...data, trust_title: e.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <CustomFormLabel sx={{ mt: 0 }}>Trust Subtitle</CustomFormLabel>
          <CustomTextField
            fullWidth
            value={data.trust_subtitle}
            onChange={(e) => setData({ ...data, trust_subtitle: e.target.value })}
          />
        </Grid>
      </Grid>

      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
          <Typography variant="subtitle1" fontWeight={600}>
            Trust Avatars ({data.trust_avatars.length}/5)
          </Typography>
          {data.trust_avatars.length < 5 && (
            <Button
              size="small"
              startIcon={<IconPlus size={16} />}
              onClick={() =>
                setData({
                  ...data,
                  trust_avatars: [...data.trust_avatars, '/images/avatars/avatar-1.jpg'],
                })
              }>
              Add Avatar
            </Button>
          )}
        </Stack>
        <Grid container spacing={2}>
          {data.trust_avatars.map((avatarUrl, idx) => (
            <Grid key={idx} size={{ xs: 12, md: 4 }}>
              <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="caption" color="text.secondary">
                    Avatar #{idx + 1}
                  </Typography>
                  {data.trust_avatars.length > 1 && (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() =>
                        setData({
                          ...data,
                          trust_avatars: data.trust_avatars.filter((_, i) => i !== idx),
                        })
                      }>
                      <IconTrash size={15} />
                    </IconButton>
                  )}
                </Stack>
                <MediaUploader
                  label=""
                  value={avatarUrl}
                  onChange={(url) => {
                    const next = [...data.trust_avatars];
                    next[idx] = url;
                    setData({ ...data, trust_avatars: next });
                  }}
                  bucket="images"
                  folder="avatars"
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider />

      <Box>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} mb={1.5}>
          <Box>
            <Typography variant="h6">Ecosystem Animation</Typography>
            <Typography variant="body2" color="text.secondary">
              Control the animated right-side hero diagram and customize all 8 service card labels.
            </Typography>
          </Box>
          <FormControlLabel
            control={
              <Switch
                checked={data.show_ecosystem_diagram}
                onChange={(e) => setData({ ...data, show_ecosystem_diagram: e.target.checked })}
              />
            }
            label="Show Ecosystem Diagram"
          />
        </Stack>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={2.5} flexWrap="wrap">
          <FormControlLabel
            control={
              <Switch
                checked={data.ecosystem_animation_enabled}
                disabled={!data.show_ecosystem_diagram}
                onChange={(e) => setData({ ...data, ecosystem_animation_enabled: e.target.checked })}
              />
            }
            label="Enable Animations"
          />
          <FormControlLabel
            control={
              <Switch
                checked={data.ecosystem_orbits_enabled}
                disabled={!data.show_ecosystem_diagram || !data.ecosystem_animation_enabled}
                onChange={(e) => setData({ ...data, ecosystem_orbits_enabled: e.target.checked })}
              />
            }
            label="Rotating Orbits"
          />
          <FormControlLabel
            control={
              <Switch
                checked={data.ecosystem_card_float_enabled}
                disabled={!data.show_ecosystem_diagram || !data.ecosystem_animation_enabled}
                onChange={(e) => setData({ ...data, ecosystem_card_float_enabled: e.target.checked })}
              />
            }
            label="Floating Cards"
          />
        </Stack>

        <Box sx={{ mb: 3, p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} mb={1}>
            <Typography variant="subtitle1" fontWeight={600}>
              Custom Animated SVG (Optional Override)
            </Typography>
            {data.ecosystem_svg_url ? (
              <Button
                size="small"
                color="inherit"
                onClick={() => setData({ ...data, ecosystem_svg_url: '' })}>
                Reset to Built-in SVG
              </Button>
            ) : null}
          </Stack>
          <Typography variant="caption" color="text.secondary" display="block" mb={1.5}>
            Upload an animated <code>.svg</code> file to Supabase Storage or paste a direct SVG URL. Leave blank to use the built-in animated Source 365 Ecosystem SVG.
          </Typography>
          <MediaUploader
            label="Right-Side Hero SVG"
            value={data.ecosystem_svg_url ?? ''}
            onChange={(url) => setData({ ...data, ecosystem_svg_url: url })}
            bucket="images"
            folder="hero-svg"
            helperText="Accepts .svg, .png, .webp, or .gif (max 5MB)."
          />
          <CustomFormLabel>Custom SVG Alt Text</CustomFormLabel>
          <CustomTextField
            fullWidth
            size="small"
            disabled={!data.show_ecosystem_diagram}
            value={data.ecosystem_svg_alt ?? ''}
            inputProps={{ maxLength: 240 }}
            onChange={(e) => setData({ ...data, ecosystem_svg_alt: e.target.value })}
            placeholder="Source 365 Digital Ecosystem Animated Diagram"
          />
        </Box>

        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Built-in Ecosystem Card Labels
        </Typography>
        <Grid container spacing={2}>
          {data.ecosystem_cards.map((card, idx) => (
            <Grid key={card.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <CustomFormLabel sx={{ mt: 0 }}>Card #{idx + 1}</CustomFormLabel>
              <CustomTextField
                fullWidth
                size="small"
                disabled={!data.show_ecosystem_diagram}
                value={card.title}
                inputProps={{ maxLength: 48 }}
                onChange={(e) => {
                  const next = [...data.ecosystem_cards];
                  next[idx] = { ...next[idx], title: e.target.value };
                  setData({ ...data, ecosystem_cards: next });
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        justifyContent="space-between"
        alignItems={{ sm: 'center' }}>
        <FormControlLabel
          control={
            <Switch
              checked={data.show_partner_marquee}
              onChange={(e) => setData({ ...data, show_partner_marquee: e.target.checked })}
            />
          }
          label="Show Partner Logo Marquee"
        />

        <Button
          component={Link}
          href="/admin/site-content"
          variant="outlined"
          size="small"
          endIcon={<IconExternalLink size={15} />}>
          Manage Partner Logos
        </Button>
      </Stack>

      <Box>
        <Button variant="contained" color="primary" disabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save Hero Section'}
        </Button>
      </Box>
    </Stack>
  );
}
