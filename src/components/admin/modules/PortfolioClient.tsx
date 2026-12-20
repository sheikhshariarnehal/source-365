'use client';

import React, { useEffect, useMemo, useState } from 'react';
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
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { IconCrown, IconEdit, IconExternalLink, IconPlus, IconTrash } from '@tabler/icons-react';
import {
  createPortfolioIndustry,
  deletePortfolioIndustry,
  deletePortfolioProject,
  savePortfolioProject,
} from '@/app/(admin)/admin/actions/portfolio';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import MediaUploader from '@/components/admin/MediaUploader';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import {
  TECH_STACK_OPTIONS,
  extractCustomNonTechTags,
  extractTechKeysFromTags,
  isProjectPremium,
} from '@/components/templates';
import type { PortfolioIndustryRow, PortfolioProjectRow } from '@/lib/data/types';

const DEFAULT_WALKTHROUGH: PortfolioProjectRow['walkthrough'] = [
  { phase: '01', title: 'Business Analysis', summary: '', output: '' },
  { phase: '02', title: 'Build Strategy', summary: '', output: '' },
  { phase: '03', title: 'Execution', summary: '', output: '' },
  { phase: '04', title: 'Monitoring & Scale', summary: '', output: '' },
];

const SUGGESTED_INDUSTRIES = [
  'Restaurant & Food',
  'Agency & SaaS',
  'Healthcare',
  'Architecture & Real Estate',
  'SaaS & AI',
  'E-Commerce',
  'Fintech & Banking',
  'Hospitality & Resorts',
  'Personal Portfolio',
] as const;

export default function PortfolioClient({
  initialProjects,
  initialIndustries = [],
}: {
  initialProjects: PortfolioProjectRow[];
  initialIndustries?: PortfolioIndustryRow[];
}) {
  const router = useRouter();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PortfolioProjectRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  const [savedIndustries, setSavedIndustries] = useState<PortfolioIndustryRow[]>(initialIndustries);
  const [showCustomIndustryInput, setShowCustomIndustryInput] = useState(false);
  const [newIndustryName, setNewIndustryName] = useState('');
  const [addingIndustry, setAddingIndustry] = useState(false);
  const [removingIndustryId, setRemovingIndustryId] = useState<string | null>(null);

  useEffect(() => {
    setSavedIndustries(initialIndustries);
  }, [initialIndustries]);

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
  const [selectedTechKeys, setSelectedTechKeys] = useState<string[]>(['nextjs', 'reactjs', 'html']);
  const [extraTagsText, setExtraTagsText] = useState('');
  const [isPremiumCard, setIsPremiumCard] = useState(true);
  const [highlight, setHighlight] = useState('');
  const [walkthrough, setWalkthrough] = useState(DEFAULT_WALKTHROUGH);
  const [featuredOnHome, setFeaturedOnHome] = useState(false);
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);

  const industryOptions = useMemo(() => {
    const byLower = new Map<string, { name: string; id?: string }>();
    for (const row of savedIndustries) {
      const trimmed = row.name?.trim();
      if (trimmed) {
        byLower.set(trimmed.toLowerCase(), { name: trimmed, id: row.id });
      }
    }
    for (const ind of SUGGESTED_INDUSTRIES) {
      if (!byLower.has(ind.toLowerCase())) {
        byLower.set(ind.toLowerCase(), { name: ind });
      }
    }
    for (const p of initialProjects) {
      const trimmed = p.client_type?.trim();
      if (trimmed && !byLower.has(trimmed.toLowerCase())) {
        byLower.set(trimmed.toLowerCase(), { name: trimmed });
      }
    }
    return Array.from(byLower.values());
  }, [savedIndustries, initialProjects]);

  const trimmedClientType = clientType.trim();
  const isCustomUnsavedClientType =
    trimmedClientType.length >= 2 &&
    !industryOptions.some((opt) => opt.name.toLowerCase() === trimmedClientType.toLowerCase());

  const usedIndustryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of initialProjects) {
      const key = p.client_type?.trim().toLowerCase();
      if (key) {
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
    return counts;
  }, [initialProjects]);

  const handleAddIndustry = async (rawName: string) => {
    const name = rawName.trim();
    if (name.length < 2) {
      setFeedback({ open: true, message: 'Enter at least 2 characters for the custom sector.', severity: 'error' });
      return;
    }
    setAddingIndustry(true);
    try {
      const res = await createPortfolioIndustry(name);
      const created = res.industry as PortfolioIndustryRow | null;
      if (created) {
        setSavedIndustries((prev) =>
          prev.some((row) => row.id === created.id || row.name.toLowerCase() === created.name.toLowerCase())
            ? prev
            : [...prev, created],
        );
        setClientType(created.name);
      } else {
        setClientType(name);
      }
      setNewIndustryName('');
      setShowCustomIndustryInput(false);
      setFeedback({
        open: true,
        message: `"${created?.name ?? name}" added and saved for future projects.`,
        severity: 'success',
      });
      router.refresh();
    } catch (err) {
      setFeedback({
        open: true,
        message: err instanceof Error ? err.message : 'Failed to save custom sector.',
        severity: 'error',
      });
    } finally {
      setAddingIndustry(false);
    }
  };

  const handleRemoveIndustry = async (ind: { name: string; id?: string }) => {
    if (!ind.id) {
      return;
    }
    const usageCount = usedIndustryCounts.get(ind.name.toLowerCase()) ?? 0;
    if (usageCount > 0) {
      setFeedback({
        open: true,
        message: `"${ind.name}" is used by ${usageCount} project${usageCount > 1 ? 's' : ''}. Update those projects first to remove it.`,
        severity: 'error',
      });
      return;
    }
    setRemovingIndustryId(ind.id);
    try {
      await deletePortfolioIndustry(ind.id);
      setSavedIndustries((prev) => prev.filter((row) => row.id !== ind.id));
      if (clientType.trim().toLowerCase() === ind.name.toLowerCase()) {
        setClientType('');
      }
      setFeedback({ open: true, message: `"${ind.name}" removed.`, severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({
        open: true,
        message: err instanceof Error ? err.message : 'Failed to remove sector.',
        severity: 'error',
      });
    } finally {
      setRemovingIndustryId(null);
    }
  };

  const distinctTableIndustries = useMemo(() => {
    const set = new Set<string>();
    for (const p of initialProjects) {
      if (p.client_type?.trim()) {
        set.add(p.client_type.trim());
      }
    }
    return Array.from(set);
  }, [initialProjects]);

  const filtered = useMemo(() => {
    return initialProjects.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) {
        return false;
      }
      if (industryFilter !== 'all' && p.client_type?.trim() !== industryFilter) {
        return false;
      }
      return true;
    });
  }, [initialProjects, categoryFilter, industryFilter]);

  const toggleTechKey = (key: string) => {
    setSelectedTechKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const openNew = () => {
    setEditingId(undefined);
    setTitle('');
    setSlug('');
    setClientType('Agency & SaaS');
    setCategory('web-development');
    setWebStack('nextjs');
    setSummary('');
    setThumbnailUrl('/images/portfolio/web-nextjs.png');
    setLiveUrl('');
    setDeliverablesText('Custom Development, Responsive UI, SEO Architecture');
    setSelectedTechKeys(['nextjs', 'reactjs', 'html']);
    setExtraTagsText('');
    setIsPremiumCard(true);
    setHighlight('');
    setWalkthrough(
      DEFAULT_WALKTHROUGH.map((s) => ({
        ...s,
        summary: 'Tailored phase delivery.',
        output: 'Verified deliverable',
      })),
    );
    setFeaturedOnHome(false);
    setDisplayOrder(initialProjects.length + 1);
    setIsPublished(true);
    setShowCustomIndustryInput(false);
    setNewIndustryName('');
    setDialogOpen(true);
  };

  const openEdit = (p: PortfolioProjectRow) => {
    const rowTags = p.tags || [];
    const techKeys = extractTechKeysFromTags(rowTags);
    const customTags = extractCustomNonTechTags(rowTags);
    const premium = isProjectPremium(p);
    const rawHighlight = p.highlight || '';
    const cleanedHighlight =
      rawHighlight.trim().toLowerCase() === 'premium' || rawHighlight.trim().toLowerCase() === 'free'
        ? ''
        : rawHighlight;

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
    setSelectedTechKeys(
      techKeys.length > 0 ? techKeys : p.web_stack ? [p.web_stack] : [],
    );
    setExtraTagsText(customTags.join(', '));
    setIsPremiumCard(premium);
    setHighlight(cleanedHighlight);
    setWalkthrough(p.walkthrough?.length === 4 ? p.walkthrough : DEFAULT_WALKTHROUGH);
    setFeaturedOnHome(p.featured_on_home);
    setDisplayOrder(p.display_order);
    setIsPublished(p.is_published);
    setShowCustomIndustryInput(false);
    setNewIndustryName('');
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const extraTags = extraTagsText
        .split(',')
        .map((s) => s.trim())
        .filter((s) => Boolean(s) && s.toLowerCase() !== 'premium');

      const combinedTags = Array.from(
        new Set([
          ...selectedTechKeys,
          ...extraTags,
          ...(isPremiumCard ? ['Premium'] : []),
        ]),
      );

      const resolvedHighlight = highlight.trim()
        ? highlight.trim()
        : isPremiumCard
          ? 'Premium'
          : 'Free';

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
        tags: combinedTags,
        highlight: resolvedHighlight,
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
    <PageContainer title="Portfolio — Source 365 Admin" description="Manage Portfolio Projects, Card Icons & Category Filters">
      <DashboardCard
        title="Portfolio Projects"
        subtitle="Manage sticky TemplateCard items, dynamic Tech Stack Icons, Premium ribbons, and Category Filter pills"
        action={
          <Button variant="contained" color="primary" startIcon={<IconPlus size={18} />} onClick={openNew}>
            Add Project
          </Button>
        }>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={3} alignItems={{ sm: 'center' }}>
          <Select size="small" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} sx={{ minWidth: 230 }}>
            <MenuItem value="all">All Service Categories ({initialProjects.length})</MenuItem>
            <MenuItem value="web-development">Web Development</MenuItem>
            <MenuItem value="business-scale-up">Business Scale-UP &amp; Marketing</MenuItem>
            <MenuItem value="mobile-app-sqa">Mobile App &amp; SQA</MenuItem>
            <MenuItem value="brand-graphics">Brand &amp; Graphics Design</MenuItem>
          </Select>

          <Select size="small" value={industryFilter} onChange={(e) => setIndustryFilter(e.target.value)} sx={{ minWidth: 220 }}>
            <MenuItem value="all">All Industry Filter Pills ({distinctTableIndustries.length})</MenuItem>
            {distinctTableIndustries.map((ind) => (
              <MenuItem key={ind} value={ind}>
                {ind}
              </MenuItem>
            ))}
          </Select>
        </Stack>

        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order</TableCell>
                <TableCell>Project &amp; Preview</TableCell>
                <TableCell>Category &amp; Industry Pill</TableCell>
                <TableCell>Card Icons &amp; Ribbon</TableCell>
                <TableCell>Homepage</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((p) => {
                const techKeys = extractTechKeysFromTags(p.tags || []);
                const activeTechOptions = TECH_STACK_OPTIONS.filter((opt) => techKeys.includes(opt.key));
                const premium = isProjectPremium(p);

                return (
                  <TableRow key={p.id} hover>
                    <TableCell sx={{ fontVariantNumeric: 'tabular-nums' }}>{p.display_order}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box
                          component="img"
                          src={p.thumbnail_url}
                          alt={p.title}
                          sx={{
                            width: 64,
                            height: 40,
                            objectFit: 'cover',
                            borderRadius: 1.5,
                            bgcolor: 'grey.100',
                            border: '1px solid',
                            borderColor: 'divider',
                            flexShrink: 0,
                          }}
                        />
                        <Box>
                          <Stack direction="row" spacing={0.75} alignItems="center">
                            <Typography variant="subtitle2" fontWeight={600}>
                              {p.title}
                            </Typography>
                            {p.live_url ? (
                              <Tooltip title={`Open Live Demo: ${p.live_url}`}>
                                <IconButton
                                  size="small"
                                  component="a"
                                  href={p.live_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  sx={{ p: 0.25 }}>
                                  <IconExternalLink size={14} />
                                </IconButton>
                              </Tooltip>
                            ) : null}
                          </Stack>
                          <Typography variant="caption" color="textSecondary">
                            /portfolio/{p.slug}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack spacing={0.5} alignItems="flex-start">
                        <Chip label={p.web_stack_label || p.category_label} size="small" variant="outlined" />
                        <Chip
                          label={p.client_type}
                          size="small"
                          sx={{ fontSize: '0.7rem', height: 20, bgcolor: 'action.hover' }}
                        />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.75} alignItems="center" flexWrap="wrap" useFlexGap>
                        {activeTechOptions.map((opt) => (
                          <Tooltip key={opt.key} title={opt.tooltip}>
                            <Box
                              sx={{
                                width: 28,
                                height: 28,
                                borderRadius: '50%',
                                bgcolor: 'background.paper',
                                border: '1px solid',
                                borderColor: 'divider',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                              }}>
                              {opt.icon}
                            </Box>
                          </Tooltip>
                        ))}
                        {premium ? (
                          <Chip
                            icon={<IconCrown size={13} />}
                            label="Premium"
                            size="small"
                            sx={{
                              background: 'linear-gradient(90deg, #ec4899, #eab308)',
                              color: '#fff',
                              fontWeight: 600,
                              fontSize: '0.7rem',
                              height: 22,
                              '& .MuiChip-icon': { color: '#fff' },
                            }}
                          />
                        ) : null}
                      </Stack>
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
                );
              })}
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
                <CustomTextField
                  fullWidth
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Kofi - React JS Coffee Shop Website Template"
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <CustomFormLabel>URL Slug</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="coffee-shop-website-template"
                />
              </Grid>

              <Grid size={{ xs: 12, md: category === 'web-development' ? 6 : 12 }}>
                <CustomFormLabel>Primary Service Category</CustomFormLabel>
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
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomFormLabel>Web Stack Sub-Filter</CustomFormLabel>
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

              <Grid size={{ xs: 12 }}>
                <CustomFormLabel>Industry Filter Pill (Client Sector)</CustomFormLabel>
                <Stack direction="row" spacing={1} alignItems="center">
                  <CustomTextField
                    fullWidth
                    required
                    value={clientType}
                    onChange={(e) => setClientType(e.target.value)}
                    placeholder="Select a pill below or type a custom sector..."
                  />
                  {isCustomUnsavedClientType ? (
                    <Button
                      type="button"
                      variant="outlined"
                      size="small"
                      disabled={addingIndustry}
                      onClick={() => void handleAddIndustry(trimmedClientType)}
                      startIcon={<IconPlus size={14} />}
                      sx={{ whiteSpace: 'nowrap', flexShrink: 0, height: 38 }}>
                      {addingIndustry ? 'Saving...' : 'Save Sector'}
                    </Button>
                  ) : null}
                </Stack>

                <Stack direction="row" spacing={0.75} mt={1} flexWrap="wrap" useFlexGap alignItems="center">
                  {industryOptions.map((ind) => {
                    const isSelected = clientType.trim().toLowerCase() === ind.name.toLowerCase();
                    const isDeletable = Boolean(ind.id) && (usedIndustryCounts.get(ind.name.toLowerCase()) ?? 0) === 0;
                    return (
                      <Chip
                        key={ind.id ?? ind.name}
                        label={ind.name}
                        size="small"
                        variant={isSelected ? 'filled' : 'outlined'}
                        color={isSelected ? 'primary' : 'default'}
                        onClick={() => setClientType(ind.name)}
                        onDelete={
                          isDeletable && removingIndustryId !== ind.id
                            ? () => void handleRemoveIndustry(ind)
                            : undefined
                        }
                        sx={{ fontSize: '0.72rem', height: 24 }}
                      />
                    );
                  })}

                  {!showCustomIndustryInput ? (
                    <Chip
                      icon={<IconPlus size={13} />}
                      label="Add Custom"
                      size="small"
                      variant="outlined"
                      onClick={() => setShowCustomIndustryInput(true)}
                      sx={{
                        fontSize: '0.72rem',
                        height: 24,
                        borderStyle: 'dashed',
                        borderColor: 'primary.main',
                        color: 'primary.main',
                        cursor: 'pointer',
                      }}
                    />
                  ) : null}
                </Stack>

                {showCustomIndustryInput ? (
                  <Stack direction="row" spacing={1} mt={1} alignItems="center">
                    <CustomTextField
                      size="small"
                      autoFocus
                      fullWidth
                      value={newIndustryName}
                      onChange={(e) => setNewIndustryName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          void handleAddIndustry(newIndustryName);
                        } else if (e.key === 'Escape') {
                          setShowCustomIndustryInput(false);
                          setNewIndustryName('');
                        }
                      }}
                      placeholder="New custom sector (e.g. EdTech & LMS)"
                    />
                    <Button
                      type="button"
                      variant="contained"
                      size="small"
                      disabled={addingIndustry || newIndustryName.trim().length < 2}
                      onClick={() => void handleAddIndustry(newIndustryName)}
                      sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {addingIndustry ? 'Saving...' : 'Add & Save'}
                    </Button>
                    <Button
                      type="button"
                      size="small"
                      color="inherit"
                      onClick={() => {
                        setShowCustomIndustryInput(false);
                        setNewIndustryName('');
                      }}>
                      Cancel
                    </Button>
                  </Stack>
                ) : null}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <CustomFormLabel>Card Description / Summary (3-line clamped on TemplateCard)</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  required
                  multiline
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </Grid>

              {/* Card Appearance: Dynamic Tech Stack Icons + Premium Ribbon */}
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'action.hover',
                  }}>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ sm: 'center' }}
                    spacing={1}
                    mb={1.5}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight={700}>
                        TemplateCard Tech Stack Icons &amp; Ribbon
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Click icons below to toggle which technology badges and tooltips appear dynamically on the card.
                      </Typography>
                    </Box>

                    <FormControlLabel
                      control={
                        <Switch
                          checked={isPremiumCard}
                          onChange={(e) => setIsPremiumCard(e.target.checked)}
                          color="warning"
                        />
                      }
                      label={
                        <Stack direction="row" spacing={0.75} alignItems="center">
                          <Typography variant="body2" fontWeight={600}>
                            Premium Ribbon
                          </Typography>
                          {isPremiumCard ? (
                            <Chip
                              label="PREMIUM"
                              size="small"
                              sx={{
                                background: 'linear-gradient(90deg, #ec4899, #eab308)',
                                color: '#fff',
                                fontWeight: 700,
                                fontSize: '0.65rem',
                                height: 20,
                              }}
                            />
                          ) : null}
                        </Stack>
                      }
                    />
                  </Stack>

                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {TECH_STACK_OPTIONS.map((opt) => {
                      const active = selectedTechKeys.includes(opt.key);
                      return (
                        <Box
                          key={opt.key}
                          component="button"
                          type="button"
                          onClick={() => toggleTechKey(opt.key)}
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1,
                            px: 1.5,
                            py: 0.75,
                            borderRadius: 999,
                            cursor: 'pointer',
                            border: '1.5px solid',
                            borderColor: active ? 'primary.main' : 'divider',
                            bgcolor: active ? 'background.paper' : 'transparent',
                            boxShadow: active ? 1 : 0,
                            opacity: active ? 1 : 0.65,
                            transition: 'all 0.15s ease',
                            '&:hover': {
                              opacity: 1,
                              borderColor: 'primary.main',
                            },
                          }}>
                          <Box
                            sx={{
                              width: 24,
                              height: 24,
                              borderRadius: '50%',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              overflow: 'hidden',
                            }}>
                            {opt.icon}
                          </Box>
                          <Typography variant="caption" fontWeight={active ? 700 : 500} color="textPrimary">
                            {opt.label}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Stack>
                </Box>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <MediaUploader
                  label="Card Mockup / Thumbnail Image (Recommended 2400×1400 PNG)"
                  value={thumbnailUrl}
                  onChange={setThumbnailUrl}
                  bucket="images"
                  folder="portfolio"
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Live Demo URL (renders &quot;Live Demo&quot; button on card)</CustomFormLabel>
                <CustomTextField fullWidth value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} placeholder="https://..." />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Detail Page Highlight Subtitle (optional)</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  value={highlight}
                  onChange={(e) => setHighlight(e.target.value)}
                  placeholder="Optional custom highlight text on /portfolio/[slug]"
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Deliverables (comma-separated, shown on detail page)</CustomFormLabel>
                <CustomTextField fullWidth value={deliverablesText} onChange={(e) => setDeliverablesText(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel>Additional Custom Tags (optional, comma-separated)</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  value={extraTagsText}
                  onChange={(e) => setExtraTagsText(e.target.value)}
                  placeholder="e.g. bKash / SSLCommerz, Technical SEO"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Divider sx={{ my: 1 }} />
                <Typography variant="h6" mb={1}>
                  4-Step Walkthrough Details (/portfolio/[slug])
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
              <Grid size={{ xs: 12, md: 8 }} display="flex" alignItems="flex-end" gap={3} flexWrap="wrap">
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
