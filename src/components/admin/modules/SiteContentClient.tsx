'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { IconEdit, IconExternalLink, IconPlus, IconTrash } from '@tabler/icons-react';
import {
  deletePartnerLogo,
  savePartnerLogo,
  saveSiteSection,
} from '@/app/(admin)/admin/actions/site-content';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import MediaUploader from '@/components/admin/MediaUploader';
import CustomPagesTab from '@/components/admin/modules/custom-pages/CustomPagesTab';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import BusinessScaleUpTab from '@/components/admin/modules/business-scale-up/BusinessScaleUpTab';
import type {
  AboutMissionContent,
  AboutSuccessContent,
  AboutVisionContent,
  AboutWhyChooseContent,
  BusinessCtaContent,
  BusinessFaqContent,
  BusinessHeroContent,
  BusinessResultsContent,
  BusinessTestimonialsContent,
  CustomPageSummary,
  HomeOverviewContent,
  PartnerLogoRecord,
  WhyUsMediaContent,
} from '@/lib/data/types';

interface SiteContentClientProps {
  logos: PartnerLogoRecord[];
  homeOverview: HomeOverviewContent;
  whyUsMedia: WhyUsMediaContent;
  aboutVision: AboutVisionContent;
  aboutMission: AboutMissionContent;
  aboutSuccess: AboutSuccessContent;
  aboutWhyChoose: AboutWhyChooseContent;
  customPages: CustomPageSummary[];
  businessHero: BusinessHeroContent;
  businessResults: BusinessResultsContent;
  businessTestimonials: BusinessTestimonialsContent;
  businessFaq: BusinessFaqContent;
  businessCta: BusinessCtaContent;
}

export default function SiteContentClient(props: SiteContentClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<'logos' | 'overview' | 'whyus' | 'business-scale-up' | 'about' | 'custom-pages'>('logos');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  // Partner Logos dialog
  const [logoDialog, setLogoDialog] = useState(false);
  const [logoId, setLogoId] = useState<string | undefined>(undefined);
  const [logoName, setLogoName] = useState('');
  const [logoLight, setLogoLight] = useState('/images/icons/client-logo-1.svg');
  const [logoDark, setLogoDark] = useState('/images/icons/client-logo-1-white.svg');
  const [logoOrder, setLogoOrder] = useState(1);
  const [logoActive, setLogoActive] = useState(true);
  const [deleteLogoTarget, setDeleteLogoTarget] = useState<PartnerLogoRecord | null>(null);
  const [deletingLogo, setDeletingLogo] = useState(false);

  // Singleton sections state
  const [overview, setOverview] = useState<HomeOverviewContent>(props.homeOverview);
  const [whyUs, setWhyUs] = useState<WhyUsMediaContent>(props.whyUsMedia);
  const [vision, setVision] = useState<AboutVisionContent>(props.aboutVision);
  const [mission, setMission] = useState<AboutMissionContent>(props.aboutMission);
  const [success, setSuccess] = useState<AboutSuccessContent>(props.aboutSuccess);
  const [whyChoose, setWhyChoose] = useState<AboutWhyChooseContent>(props.aboutWhyChoose);

  const openNewLogo = () => {
    setLogoId(undefined);
    setLogoName('');
    setLogoLight('/images/icons/client-logo-1.svg');
    setLogoDark('/images/icons/client-logo-1-white.svg');
    setLogoOrder(props.logos.length + 1);
    setLogoActive(true);
    setLogoDialog(true);
  };

  const openEditLogo = (l: PartnerLogoRecord) => {
    setLogoId(l.id);
    setLogoName(l.name);
    setLogoLight(l.light_logo_url);
    setLogoDark(l.dark_logo_url);
    setLogoOrder(l.display_order);
    setLogoActive(l.is_active);
    setLogoDialog(true);
  };

  const handleSaveLogo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await savePartnerLogo({
        id: logoId,
        name: logoName,
        light_logo_url: logoLight,
        dark_logo_url: logoDark,
        display_order: Number(logoOrder) || 0,
        is_active: logoActive,
      });
      setLogoDialog(false);
      setFeedback({ open: true, message: 'Partner Logo saved and Hero marquee cache refreshed.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Save failed.', severity: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLogo = async () => {
    if (!deleteLogoTarget) {
      return;
    }
    setDeletingLogo(true);
    try {
      await deletePartnerLogo(deleteLogoTarget.id);
      setDeleteLogoTarget(null);
      setFeedback({ open: true, message: 'Partner Logo removed.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Delete failed.', severity: 'error' });
    } finally {
      setDeletingLogo(false);
    }
  };

  const handleSaveSection = async (
    key: 'home_overview' | 'home_why_us_media' | 'about_vision' | 'about_mission' | 'about_success' | 'about_why_choose',
    content: unknown,
    msg: string,
  ) => {
    setSaving(true);
    try {
      await saveSiteSection(key, content as Record<string, unknown>);
      setFeedback({ open: true, message: msg, severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Save failed.', severity: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageContainer title="Site Content — Source 365 Admin" description="Manage Partner Logos, Stats, Media, About sections, and Custom Pages">
      <DashboardCard
        title="Site Content Manager"
        subtitle="Control dynamic Homepage sections, About Us content blocks, and Custom HTML Pages"
        action={
          <Button
            component={Link}
            href="/admin/home"
            variant="outlined"
            size="small"
            endIcon={<IconExternalLink size={15} />}>
            Open Home Page Editor
          </Button>
        }>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto" sx={{ mb: 3 }}>
          <Tab value="logos" label={`Partner Logos (${props.logos.length})`} />
          <Tab value="overview" label="Home Overview & Stats" />
          <Tab value="whyus" label="Why Source 365 Media" />
          <Tab value="business-scale-up" label="Business Scale-Up" />
          <Tab value="about" label="About Page Sections" />
          <Tab value="custom-pages" label={`Custom Pages (${props.customPages.length})`} />
        </Tabs>

        {tab === 'logos' ? (
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="body2" color="textSecondary">
                Logos shown in the homepage Hero partner marquee.
              </Typography>
              <Button variant="contained" color="primary" startIcon={<IconPlus size={18} />} onClick={openNewLogo}>
                Add Partner Logo
              </Button>
            </Stack>
            <Box sx={{ overflowX: 'auto' }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Order</TableCell>
                    <TableCell>Partner Name</TableCell>
                    <TableCell>Light Preview</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {props.logos.map((l) => (
                    <TableRow key={l.id} hover>
                      <TableCell>{l.display_order}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{l.name}</TableCell>
                      <TableCell>
                        <img src={l.light_logo_url} alt={l.name} style={{ maxHeight: 28, maxWidth: 120, objectFit: 'contain' }} />
                      </TableCell>
                      <TableCell>
                        <Chip label={l.is_active ? 'Active' : 'Hidden'} size="small" color={l.is_active ? 'success' : 'default'} />
                      </TableCell>
                      <TableCell align="right">
                        <IconButton size="small" color="primary" onClick={() => openEditLogo(l)}>
                          <IconEdit size={18} />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => setDeleteLogoTarget(l)}>
                          <IconTrash size={18} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Box>
        ) : null}

        {tab === 'overview' ? (
          <Stack spacing={3}>
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Section Heading</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  value={overview.heading}
                  onChange={(e) => setOverview({ ...overview, heading: e.target.value })}
                />
                <CustomFormLabel>Description</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  multiline
                  rows={3}
                  value={overview.description}
                  onChange={(e) => setOverview({ ...overview, description: e.target.value })}
                />
                <Grid container spacing={2}>
                  <Grid size={{ xs: 6 }}>
                    <CustomFormLabel>Trustpilot Rating</CustomFormLabel>
                    <CustomTextField
                      fullWidth
                      value={overview.trustpilot.rating}
                      onChange={(e) =>
                        setOverview({ ...overview, trustpilot: { ...overview.trustpilot, rating: e.target.value } })
                      }
                    />
                  </Grid>
                  <Grid size={{ xs: 6 }}>
                    <CustomFormLabel>Qualifier Text</CustomFormLabel>
                    <CustomTextField
                      fullWidth
                      value={overview.trustpilot.qualifier}
                      onChange={(e) =>
                        setOverview({ ...overview, trustpilot: { ...overview.trustpilot, qualifier: e.target.value } })
                      }
                    />
                  </Grid>
                </Grid>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <MediaUploader
                  label="Consultation Photo (Right Card)"
                  value={overview.photo_url}
                  onChange={(url) => setOverview({ ...overview, photo_url: url })}
                  bucket="images"
                  folder="overview"
                />
              </Grid>
            </Grid>

            <Divider />
            <Typography variant="h6">KPI Stat Cards (3 Cards)</Typography>
            <Grid container spacing={2}>
              {overview.stats.map((st, idx) => (
                <Grid key={idx} size={{ xs: 12, md: 4 }}>
                  <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                    <Stack direction="row" spacing={1}>
                      <CustomTextField
                        label="Value"
                        size="small"
                        value={st.value}
                        onChange={(e) => {
                          const next = [...overview.stats];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setOverview({ ...overview, stats: next });
                        }}
                      />
                      <CustomTextField
                        label="Suffix"
                        size="small"
                        sx={{ width: 80 }}
                        value={st.suffix}
                        onChange={(e) => {
                          const next = [...overview.stats];
                          next[idx] = { ...next[idx], suffix: e.target.value };
                          setOverview({ ...overview, stats: next });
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
                        const next = [...overview.stats];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setOverview({ ...overview, stats: next });
                      }}
                    />
                    <CustomTextField
                      fullWidth
                      size="small"
                      label="Sublabel"
                      value={st.sublabel || ''}
                      sx={{ mt: 1.5 }}
                      onChange={(e) => {
                        const next = [...overview.stats];
                        next[idx] = { ...next[idx], sublabel: e.target.value };
                        setOverview({ ...overview, stats: next });
                      }}
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Box>
              <Button
                variant="contained"
                color="primary"
                disabled={saving}
                onClick={() =>
                  handleSaveSection(
                    'home_overview',
                    overview,
                    'Homepage Overview stats & photo updated.',
                  )
                }>
                {saving ? 'Saving...' : 'Save Home Overview'}
              </Button>
            </Box>
          </Stack>
        ) : null}

        {tab === 'whyus' ? (
          <Stack spacing={3} maxWidth={720}>
            <Box>
              <CustomFormLabel>Center Showcase Media Type</CustomFormLabel>
              <RadioGroup
                row
                value={whyUs.media_type}
                onChange={(e) => setWhyUs({ ...whyUs, media_type: e.target.value as 'image' | 'video' })}>
                <FormControlLabel value="image" control={<Radio />} label="Image" />
                <FormControlLabel value="video" control={<Radio />} label="Video (MP4 / WebM)" />
              </RadioGroup>
            </Box>

            <MediaUploader
              label={whyUs.media_type === 'video' ? 'Showcase Video File / URL' : 'Showcase Image'}
              value={whyUs.media_url}
              onChange={(url) => setWhyUs({ ...whyUs, media_url: url })}
              bucket={whyUs.media_type === 'video' ? 'videos' : 'images'}
              folder="why-us"
            />

            {whyUs.media_type === 'video' ? (
              <MediaUploader
                label="Video Poster Image (shown before play)"
                value={whyUs.poster_url}
                onChange={(url) => setWhyUs({ ...whyUs, poster_url: url })}
                bucket="images"
                folder="why-us"
              />
            ) : null}

            <CustomTextField
              label="Accessible Alt / Caption"
              fullWidth
              value={whyUs.alt_text}
              onChange={(e) => setWhyUs({ ...whyUs, alt_text: e.target.value })}
            />

            <Box>
              <Button
                variant="contained"
                color="primary"
                disabled={saving}
                onClick={() =>
                  handleSaveSection('home_why_us_media', whyUs, 'Why Source 365 media updated.')
                }>
                {saving ? 'Saving...' : 'Save Why Source 365 Media'}
              </Button>
            </Box>
          </Stack>
        ) : null}

        {tab === 'business-scale-up' ? (
          <BusinessScaleUpTab
            hero={props.businessHero}
            results={props.businessResults}
            testimonials={props.businessTestimonials}
            faq={props.businessFaq}
            cta={props.businessCta}
            onFeedback={(message, severity = 'success') => setFeedback({ open: true, message, severity })}
            onSaved={() => router.refresh()}
          />
        ) : null}

        {tab === 'about' ? (
          <Stack spacing={4}>
            {/* Vision */}
            <Box sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5">About — Vision &amp; 3-Image Gallery</Typography>
                <Button
                  variant="contained"
                  size="small"
                  disabled={saving}
                  onClick={() => handleSaveSection('about_vision', vision, 'About Vision saved.')}>
                  Save Vision
                </Button>
              </Stack>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <CustomFormLabel>Badge</CustomFormLabel>
                  <CustomTextField
                    fullWidth
                    size="small"
                    value={vision.badge}
                    onChange={(e) => setVision({ ...vision, badge: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                  <CustomFormLabel>Heading</CustomFormLabel>
                  <CustomTextField
                    fullWidth
                    size="small"
                    value={vision.heading}
                    onChange={(e) => setVision({ ...vision, heading: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <CustomFormLabel>Description</CustomFormLabel>
                  <CustomTextField
                    fullWidth
                    multiline
                    rows={2}
                    value={vision.description}
                    onChange={(e) => setVision({ ...vision, description: e.target.value })}
                  />
                </Grid>
                {[0, 1, 2].map((i) => (
                  <Grid key={i} size={{ xs: 12, md: 4 }}>
                    <MediaUploader
                      label={`Gallery Image ${i + 1}`}
                      value={vision.gallery_images[i] || ''}
                      onChange={(url) => {
                        const imgs = [...vision.gallery_images] as [string, string, string];
                        imgs[i] = url;
                        setVision({ ...vision, gallery_images: imgs });
                      }}
                      bucket="images"
                      folder="about"
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Mission */}
            <Box sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5">About — Our Mission</Typography>
                <Button
                  variant="contained"
                  size="small"
                  disabled={saving}
                  onClick={() => handleSaveSection('about_mission', mission, 'About Mission saved.')}>
                  Save Mission
                </Button>
              </Stack>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomFormLabel>Heading</CustomFormLabel>
                  <CustomTextField
                    fullWidth
                    size="small"
                    value={mission.heading}
                    onChange={(e) => setMission({ ...mission, heading: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomFormLabel>Lead Person (Task Card)</CustomFormLabel>
                  <CustomTextField
                    fullWidth
                    size="small"
                    value={mission.task_card.person_name}
                    onChange={(e) =>
                      setMission({
                        ...mission,
                        task_card: { ...mission.task_card, person_name: e.target.value },
                      })
                    }
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <CustomFormLabel>Description</CustomFormLabel>
                  <CustomTextField
                    fullWidth
                    multiline
                    rows={2}
                    value={mission.description}
                    onChange={(e) => setMission({ ...mission, description: e.target.value })}
                  />
                </Grid>
              </Grid>
            </Box>

            {/* Our Success Counters */}
            <Box sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5">About — Achievement Counters</Typography>
                <Button
                  variant="contained"
                  size="small"
                  disabled={saving}
                  onClick={() => handleSaveSection('about_success', success, 'About Counters saved.')}>
                  Save Counters
                </Button>
              </Stack>
              <Grid container spacing={2} mb={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomTextField
                    label="Heading"
                    fullWidth
                    size="small"
                    value={success.heading}
                    onChange={(e) => setSuccess({ ...success, heading: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomTextField
                    label="Description"
                    fullWidth
                    size="small"
                    value={success.description}
                    onChange={(e) => setSuccess({ ...success, description: e.target.value })}
                  />
                </Grid>
              </Grid>
              <Grid container spacing={2}>
                {success.counters.map((c, idx) => (
                  <Grid key={idx} size={{ xs: 12, md: 4 }}>
                    <Stack direction="row" spacing={1}>
                      <CustomTextField
                        label="Number"
                        type="number"
                        size="small"
                        value={c.value}
                        onChange={(e) => {
                          const next = [...success.counters];
                          next[idx] = { ...next[idx], value: Number(e.target.value) };
                          setSuccess({ ...success, counters: next });
                        }}
                      />
                      <CustomTextField
                        label="Label"
                        fullWidth
                        size="small"
                        value={c.label}
                        onChange={(e) => {
                          const next = [...success.counters];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setSuccess({ ...success, counters: next });
                        }}
                      />
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Why Choose Us */}
            <Box sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5">About — Why Choose Source 365</Typography>
                <Button
                  variant="contained"
                  size="small"
                  disabled={saving}
                  onClick={() => handleSaveSection('about_why_choose', whyChoose, 'About Why Choose Us saved.')}>
                  Save Section
                </Button>
              </Stack>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomTextField
                    label="Heading"
                    fullWidth
                    size="small"
                    value={whyChoose.heading}
                    onChange={(e) => setWhyChoose({ ...whyChoose, heading: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomTextField
                    label="Description"
                    fullWidth
                    size="small"
                    value={whyChoose.description}
                    onChange={(e) => setWhyChoose({ ...whyChoose, description: e.target.value })}
                  />
                </Grid>
                {whyChoose.features.map((feat, idx) => (
                  <Grid key={idx} size={{ xs: 12, sm: 6 }}>
                    <CustomTextField
                      label={`Feature ${idx + 1}`}
                      fullWidth
                      size="small"
                      value={feat.label}
                      onChange={(e) => {
                        const next = [...whyChoose.features];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setWhyChoose({ ...whyChoose, features: next });
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Stack>
        ) : null}

        {tab === 'custom-pages' ? <CustomPagesTab pages={props.customPages} onFeedback={setFeedback} /> : null}
      </DashboardCard>

      {/* Logo Dialog */}
      <Dialog open={logoDialog} onClose={() => setLogoDialog(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSaveLogo}>
          <DialogTitle>{logoId ? 'Edit Partner Logo' : 'Add Partner Logo'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 8 }}>
                <CustomFormLabel>Partner Brand Name</CustomFormLabel>
                <CustomTextField fullWidth required value={logoName} onChange={(e) => setLogoName(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <CustomFormLabel>Order</CustomFormLabel>
                <CustomTextField fullWidth type="number" value={logoOrder} onChange={(e) => setLogoOrder(Number(e.target.value))} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <MediaUploader label="Light Theme Logo (Dark ink)" value={logoLight} onChange={setLogoLight} bucket="images" folder="logos" />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <MediaUploader label="Dark Theme Logo (White ink)" value={logoDark} onChange={setLogoDark} bucket="images" folder="logos" />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControlLabel
                  control={<Switch checked={logoActive} onChange={(e) => setLogoActive(e.target.checked)} />}
                  label="Active in Hero Marquee"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setLogoDialog(false)} color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" disabled={saving}>
              Save Logo
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleteLogoTarget)}
        title="Delete Partner Logo?"
        description={`Remove "${deleteLogoTarget?.name || ''}" from the homepage marquee?`}
        loading={deletingLogo}
        onCancel={() => setDeleteLogoTarget(null)}
        onConfirm={handleDeleteLogo}
      />
      <AdminFeedbackSnackbar feedback={feedback} onClose={() => setFeedback((f) => ({ ...f, open: false }))} />
    </PageContainer>
  );
}
