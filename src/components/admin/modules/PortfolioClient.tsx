'use client';

import React, { useMemo, useState } from 'react';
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
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import { deletePortfolioProject, savePortfolioProject } from '@/app/(admin)/admin/actions/portfolio';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import MediaUploader from '@/components/admin/MediaUploader';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import type { PortfolioProjectRow } from '@/lib/data/types';

const DEFAULT_WALKTHROUGH: PortfolioProjectRow['walkthrough'] = [
  { phase: '01', title: 'Business Analysis', summary: '', output: '' },
  { phase: '02', title: 'Build Strategy', summary: '', output: '' },
  { phase: '03', title: 'Execution', summary: '', output: '' },
  { phase: '04', title: 'Monitoring & Scale', summary: '', output: '' },
];

export default function PortfolioClient({ initialProjects }: { initialProjects: PortfolioProjectRow[] }) {
  const router = useRouter();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PortfolioProjectRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [clientType, setClientType] = useState('');
  const [category, setCategory] = useState<PortfolioProjectRow['category']>('web-development');
  const [webStack, setWebStack] = useState<'wordpress' | 'nextjs' | 'mern'>('nextjs');
  const [summary, setSummary] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [highlight, setHighlight] = useState('');
  const [walkthrough, setWalkthrough] = useState(DEFAULT_WALKTHROUGH);
  const [featuredOnHome, setFeaturedOnHome] = useState(false);
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);

  const filtered = useMemo(() => {
    if (categoryFilter === 'all') {
      return initialProjects;
    }
    return initialProjects.filter((p) => p.category === categoryFilter);
  }, [initialProjects, categoryFilter]);

  const openNew = () => {
    setEditingId(undefined);
    setTitle('');
    setSlug('');
    setClientType('E-Commerce Brand');
    setCategory('web-development');
    setWebStack('nextjs');
    setSummary('');
    setThumbnailUrl('/images/portfolio/web-nextjs.png');
    setLiveUrl('');
    setDeliverablesText('Custom Development, SQA Testing, Server-Side Tracking');
    setTagsText('Next.js, TypeScript');
    setHighlight('');
    setWalkthrough(DEFAULT_WALKTHROUGH.map((s) => ({ ...s, summary: 'Tailored phase delivery.', output: 'Verified deliverable' })));
    setFeaturedOnHome(false);
    setDisplayOrder(initialProjects.length + 1);
    setIsPublished(true);
    setDialogOpen(true);
  };

  const openEdit = (p: PortfolioProjectRow) => {
    setEditingId(p.id);
    setTitle(p.title);
    setSlug(p.slug);
    setClientType(p.client_type);
    setCategory(p.category);
    setWebStack(p.web_stack ?? 'nextjs');
    setSummary(p.summary);
    setThumbnailUrl(p.thumbnail_url);
    setLiveUrl(p.live_url || '');
    setDeliverablesText((p.deliverables || []).join(', '));
    setTagsText((p.tags || []).join(', '));
    setHighlight(p.highlight || '');
    setWalkthrough(p.walkthrough?.length === 4 ? p.walkthrough : DEFAULT_WALKTHROUGH);
    setFeaturedOnHome(p.featured_on_home);
    setDisplayOrder(p.display_order);
    setIsPublished(p.is_published);
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await savePortfolioProject({
        id: editingId,
        slug:
          slug.trim() ||
          title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        title,
        client_type: clientType,
        category,
        web_stack: category === 'web-development' ? webStack : null,
        summary,
        thumbnail_url: thumbnailUrl,
        gallery: [{ src: thumbnailUrl, caption: title }],
        live_url: liveUrl || null,
        deliverables: deliverablesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        tags: tagsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        highlight,
        walkthrough,
        featured_on_home: featuredOnHome,
        display_order: Number(displayOrder) || 0,
        is_published: isPublished,
      });
      setDialogOpen(false);
      setFeedback({ open: true, message: 'Portfolio project saved and cache refreshed.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Save failed.', severity: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) {
      return;
    }
    setDeleting(true);
    try {
      await deletePortfolioProject(deleteTarget.id);
      setDeleteTarget(null);
      setFeedback({ open: true, message: 'Project deleted.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Delete failed.', severity: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <PageContainer title="Portfolio — Source 365 Admin" description="Manage Portfolio Projects and walkthroughs">
      <DashboardCard
        title="Portfolio Projects"
        subtitle="Manage Our Work stack cards on Home and full 4-step walkthrough pages"
        action={
          <Button variant="contained" color="primary" startIcon={<IconPlus size={18} />} onClick={openNew}>
            Add Project
          </Button>
        }>
        <Stack direction="row" spacing={2} mb={3} alignItems="center">
          <Select size="small" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} sx={{ minWidth: 220 }}>
            <MenuItem value="all">All Categories ({initialProjects.length})</MenuItem>
            <MenuItem value="web-development">Web Development</MenuItem>
            <MenuItem value="business-scale-up">Business Scale-UP &amp; Marketing</MenuItem>
            <MenuItem value="mobile-app-sqa">Mobile App &amp; SQA</MenuItem>
            <MenuItem value="brand-graphics">Brand &amp; Graphics Design</MenuItem>
          </Select>
        </Stack>

        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order</TableCell>
                <TableCell>Project</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Homepage</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell sx={{ fontVariantNumeric: 'tabular-nums' }}>{p.display_order}</TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {p.title}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      /{p.slug} &middot; {p.client_type}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={p.web_stack_label || p.category_label} size="small" variant="outlined" />
                  </TableCell>
                  <TableCell>
                    {p.featured_on_home ? <Chip label="Featured on Home" size="small" color="primary" /> : '—'}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={p.is_published ? 'Published' : 'Hidden'}
                      size="small"
                      color={p.is_published ? 'success' : 'default'}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      <IconButton size="small" color="primary" onClick={() => openEdit(p)} aria-label="Edit project">
                        <IconEdit size={18} />
                      </IconButton>
                      <IconButton size="small" color="error" onClick={() => setDeleteTarget(p)} aria-label="Delete project">
                        <IconTrash size={18} />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </DashboardCard>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <form onSubmit={handleSave}>
          <DialogTitle>{editingId ? 'Edit Portfolio Project' : 'Add Portfolio Project'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, md: 8 }}>
                <CustomFormLabel>Project Title</CustomFormLabel>
                <CustomTextField fullWidth required value={title} onChange={(e) => setTitle(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <CustomFormLabel>URL Slug</CustomFormLabel>
                <CustomTextField fullWidth required value={slug} onChange={(e) => setSlug(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <CustomFormLabel>Category</CustomFormLabel>
                <Select
                  fullWidth
                  size="small"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PortfolioProjectRow['category'])}>
                  <MenuItem value="web-development">Web Development</MenuItem>
                  <MenuItem value="business-scale-up">Business Scale-UP &amp; Marketing</MenuItem>
                  <MenuItem value="mobile-app-sqa">Mobile App &amp; SQA</MenuItem>
                  <MenuItem value="brand-graphics">Brand &amp; Graphics Design</MenuItem>
                </Select>
              </Grid>

              {category === 'web-development' ? (
                <Grid size={{ xs: 12, md: 4 }}>
                  <CustomFormLabel>Web Stack</CustomFormLabel>
                  <Select
                    fullWidth
                    size="small"
                    value={webStack}
                    onChange={(e) => setWebStack(e.target.value as 'wordpress' | 'nextjs' | 'mern')}>
                    <MenuItem value="wordpress">WordPress &amp; WooCommerce</MenuItem>
                    <MenuItem value="nextjs">Next.js &amp; React</MenuItem>
                    <MenuItem value="mern">Full-Stack MERN</MenuItem>
                  </Select>
                </Grid>
              ) : null}

              <Grid size={{ xs: 12, md: 4 }}>
                <CustomFormLabel>Client Sector / Type</CustomFormLabel>
                <CustomTextField fullWidth required value={clientType} onChange={(e) => setClientType(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <CustomFormLabel>Summary</CustomFormLabel>
                <CustomTextField fullWidth required multiline rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <MediaUploader
                  label="Thumbnail Image"
                  value={thumbnailUrl}
                  onChange={setThumbnailUrl}
                  bucket="images"
                  folder="portfolio"
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Live Demo URL (optional)</CustomFormLabel>
                <CustomTextField fullWidth value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} placeholder="https://..." />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Highlight Badge</CustomFormLabel>
                <CustomTextField fullWidth value={highlight} onChange={(e) => setHighlight(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Deliverables (comma-separated)</CustomFormLabel>
                <CustomTextField fullWidth value={deliverablesText} onChange={(e) => setDeliverablesText(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Tags (comma-separated)</CustomFormLabel>
                <CustomTextField fullWidth value={tagsText} onChange={(e) => setTagsText(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Divider sx={{ my: 1 }} />
                <Typography variant="h6" mb={1}>
                  4-Step Walkthrough Details
                </Typography>
                <Grid container spacing={2}>
                  {walkthrough.map((step, i) => (
                    <Grid key={step.phase} size={{ xs: 12, md: 6 }}>
                      <Typography variant="subtitle2" color="primary" fontWeight={700}>
                        {step.phase} — {step.title}
                      </Typography>
                      <CustomTextField
                        fullWidth
                        size="small"
                        multiline
                        rows={2}
                        label="Step Summary"
                        value={step.summary}
                        onChange={(e) => {
                          const next = [...walkthrough];
                          next[i] = { ...next[i], summary: e.target.value };
                          setWalkthrough(next);
                        }}
                        sx={{ mt: 1 }}
                      />
                      <CustomTextField
                        fullWidth
                        size="small"
                        label="Key Output"
                        value={step.output}
                        onChange={(e) => {
                          const next = [...walkthrough];
                          next[i] = { ...next[i], output: e.target.value };
                          setWalkthrough(next);
                        }}
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <CustomFormLabel>Display Order</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  type="number"
                  size="small"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 8 }} display="flex" alignItems="flex-end" gap={3}>
                <FormControlLabel
                  control={<Switch checked={featuredOnHome} onChange={(e) => setFeaturedOnHome(e.target.checked)} />}
                  label="Show on Homepage (Our Work)"
                />
                <FormControlLabel
                  control={<Switch checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />}
                  label="Published"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setDialogOpen(false)} color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Project'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete Portfolio Project?"
        description={`Delete "${deleteTarget?.title || ''}" permanently?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
      <AdminFeedbackSnackbar feedback={feedback} onClose={() => setFeedback((f) => ({ ...f, open: false }))} />
    </PageContainer>
  );
}
