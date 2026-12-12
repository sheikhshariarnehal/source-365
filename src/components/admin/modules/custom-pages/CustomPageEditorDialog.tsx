'use client';

import React, { useMemo, useRef, useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import {
  IconChevronDown,
  IconCode,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconDeviceTablet,
  IconEye,
  IconFileUpload,
  IconX,
} from '@tabler/icons-react';
import { saveCustomPage } from '@/app/(admin)/admin/actions/custom-pages';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import { buildCustomPageDocument } from '@/lib/custom-pages/document';
import { MAX_CUSTOM_PAGE_HTML_BYTES, slugifyPageName, validateCustomPageSlug } from '@/lib/custom-pages/slug';
import AssetUrlHelper from './AssetUrlHelper';
import { useSiteOrigin } from './useSiteOrigin';

const STARTER_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Special Offer</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 100vh; }
  </style>
</head>
<body>
  <h1>Special Offer</h1>
</body>
</html>
`;

const PREVIEW_WIDTHS = { desktop: '100%', tablet: '768px', mobile: '390px' } as const;

export interface CustomPageDraft {
  id?: string;
  title: string;
  slug: string;
  html_content: string;
  meta_title: string;
  meta_description: string;
  no_index: boolean;
  is_published: boolean;
}

export function emptyCustomPageDraft(): CustomPageDraft {
  return {
    title: '',
    slug: '',
    html_content: STARTER_HTML,
    meta_title: '',
    meta_description: '',
    no_index: false,
    is_published: true,
  };
}

interface CustomPageEditorDialogProps {
  initial: CustomPageDraft;
  onClose: () => void;
  onSaved: (message: string) => void;
}

function sanitizeSlugInput(value: string): string {
  return value
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-{2,}/g, '-');
}

function isDraftDirty(a: CustomPageDraft, b: CustomPageDraft): boolean {
  return (
    a.title !== b.title ||
    a.slug !== b.slug ||
    a.html_content !== b.html_content ||
    a.meta_title !== b.meta_title ||
    a.meta_description !== b.meta_description ||
    a.no_index !== b.no_index ||
    a.is_published !== b.is_published
  );
}

export default function CustomPageEditorDialog({ initial, onClose, onSaved }: CustomPageEditorDialogProps) {
  const origin = useSiteOrigin();
  const isNew = !initial.id;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [draft, setDraft] = useState<CustomPageDraft>(initial);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [showSlugError, setShowSlugError] = useState(false);
  const [view, setView] = useState<'code' | 'preview'>('code');
  const [device, setDevice] = useState<keyof typeof PREVIEW_WIDTHS>('desktop');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dirty = isDraftDirty(draft, initial);
  const slugCheck = validateCustomPageSlug(draft.slug);
  const htmlBytes = useMemo(() => new Blob([draft.html_content]).size, [draft.html_content]);

  const previewDoc = useMemo(
    () =>
      view === 'preview'
        ? buildCustomPageDocument(draft.html_content, {
            metaTitle: draft.meta_title,
            metaDescription: draft.meta_description,
            noIndex: draft.no_index,
          })
        : '',
    [view, draft.html_content, draft.meta_title, draft.meta_description, draft.no_index],
  );

  const update = (patch: Partial<CustomPageDraft>) => setDraft((d) => ({ ...d, ...patch }));

  const handleClose = () => {
    if (saving) {
      return;
    }
    if (dirty && !window.confirm('Discard unsaved changes to this custom page?')) {
      return;
    }
    onClose();
  };

  const handleTitleChange = (title: string) => {
    update(slugTouched ? { title } : { title, slug: slugifyPageName(title) });
  };

  const handleHtmlFile = async (file: File | undefined) => {
    if (!file) {
      return;
    }
    setError(null);
    if (file.size > MAX_CUSTOM_PAGE_HTML_BYTES) {
      setError('HTML file is too large (max ~2 MB). Host large images with the asset uploader instead.');
      return;
    }
    if (draft.html_content.trim() && draft.html_content !== STARTER_HTML) {
      if (!window.confirm(`Replace the current HTML with "${file.name}"?`)) {
        return;
      }
    }
    try {
      const text = await file.text();
      const patch: Partial<CustomPageDraft> = { html_content: text };
      if (!draft.title.trim()) {
        const name = file.name.replace(/\.html?$/i, '').replace(/[-_]+/g, ' ').trim();
        patch.title = name;
        if (!slugTouched) {
          patch.slug = slugifyPageName(name);
        }
      }
      update(patch);
    } catch {
      setError('Could not read the selected HTML file. Please try again.');
    }
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Tab' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }
    e.preventDefault();
    const el = e.currentTarget;
    const { selectionStart, selectionEnd, value } = el;
    const next = `${value.slice(0, selectionStart)}  ${value.slice(selectionEnd)}`;
    update({ html_content: next });
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = selectionStart + 2;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowSlugError(true);
    setError(null);
    if (!draft.title.trim()) {
      setError('Page name is required.');
      return;
    }
    if (!slugCheck.ok) {
      setError(slugCheck.reason);
      return;
    }
    if (htmlBytes > MAX_CUSTOM_PAGE_HTML_BYTES) {
      setError('HTML is too large (max ~2 MB).');
      return;
    }
    setSaving(true);
    try {
      const result = await saveCustomPage({
        id: draft.id,
        title: draft.title,
        slug: draft.slug,
        html_content: draft.html_content,
        meta_title: draft.meta_title || null,
        meta_description: draft.meta_description || null,
        no_index: draft.no_index,
        is_published: draft.is_published,
      });
      onSaved(
        draft.is_published
          ? `Custom page saved. Live at /${result.slug}`
          : `Custom page saved as draft (/${result.slug} is hidden).`,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open fullScreen onClose={handleClose}>
      <Box component="form" onSubmit={handleSave} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={2}
          sx={{ px: 3, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Button color="inherit" onClick={handleClose} startIcon={<IconX size={18} />} disabled={saving}>
            Close
          </Button>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h5" noWrap>
              {isNew ? 'New Custom Page' : `Edit: ${initial.title}`}
            </Typography>
            <Typography variant="body2" color="textSecondary" noWrap>
              {origin || ''}/{draft.slug || 'your-slug'}
            </Typography>
          </Box>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? 'Saving...' : isNew ? 'Create Page' : 'Save Changes'}
          </Button>
        </Stack>

        {error ? (
          <Alert severity="error" onClose={() => setError(null)} sx={{ mx: 3, mt: 2 }}>
            {error}
          </Alert>
        ) : null}

        <Box sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
          {/* Settings column */}
          <Box
            sx={{
              width: { xs: '100%', md: 380 },
              flexShrink: 0,
              overflowY: 'auto',
              p: 3,
              pt: 1,
              borderRight: { md: '1px solid' },
              borderColor: { md: 'divider' },
            }}>
            <CustomFormLabel htmlFor="custom-page-title">Page Name</CustomFormLabel>
            <CustomTextField
              id="custom-page-title"
              fullWidth
              size="small"
              placeholder="Offer Page"
              value={draft.title}
              onChange={(e) => handleTitleChange(e.target.value)}
            />

            <CustomFormLabel htmlFor="custom-page-slug">URL Slug</CustomFormLabel>
            <CustomTextField
              id="custom-page-slug"
              fullWidth
              size="small"
              placeholder="offer-page"
              value={draft.slug}
              onChange={(e) => {
                setSlugTouched(true);
                update({ slug: sanitizeSlugInput(e.target.value) });
              }}
              onBlur={() => {
                setShowSlugError(true);
                update({ slug: draft.slug.replace(/^-+|-+$/g, '') });
              }}
              error={showSlugError && !slugCheck.ok}
              helperText={
                showSlugError && !slugCheck.ok
                  ? slugCheck.reason
                  : 'Lowercase letters, numbers and hyphens. The page is served at the root of your domain.'
              }
              slotProps={{
                input: { startAdornment: <InputAdornment position="start">/</InputAdornment> },
              }}
            />

            <Box mt={2}>
              <FormControlLabel
                control={
                  <Switch checked={draft.is_published} onChange={(e) => update({ is_published: e.target.checked })} />
                }
                label={draft.is_published ? 'Published (visible to visitors)' : 'Draft (returns 404 to visitors)'}
              />
            </Box>

            <Accordion
              disableGutters
              elevation={0}
              defaultExpanded={Boolean(initial.meta_title || initial.meta_description || initial.no_index)}
              sx={{ mt: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1.5, '&:before': { display: 'none' } }}>
              <AccordionSummary expandIcon={<IconChevronDown size={18} />}>
                <Typography variant="subtitle1" fontWeight={600}>
                  SEO (optional)
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <Typography variant="caption" color="textSecondary">
                  Leave empty to use the &lt;title&gt; and &lt;meta&gt; tags inside your HTML.
                </Typography>
                <CustomTextField
                  label="Meta Title"
                  fullWidth
                  size="small"
                  sx={{ mt: 2 }}
                  value={draft.meta_title}
                  onChange={(e) => update({ meta_title: e.target.value })}
                />
                <CustomTextField
                  label="Meta Description"
                  fullWidth
                  multiline
                  minRows={2}
                  size="small"
                  sx={{ mt: 2 }}
                  value={draft.meta_description}
                  onChange={(e) => update({ meta_description: e.target.value })}
                />
                <FormControlLabel
                  sx={{ mt: 1 }}
                  control={<Switch checked={draft.no_index} onChange={(e) => update({ no_index: e.target.checked })} />}
                  label="Hide from Google (noindex)"
                />
              </AccordionDetails>
            </Accordion>

            <Divider sx={{ my: 2 }} />
            <AssetUrlHelper />
          </Box>

          {/* Editor / preview column */}
          <Box sx={{ flex: 1, minWidth: 0, minHeight: { xs: 480, md: 0 }, display: 'flex', flexDirection: 'column' }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ px: 2, borderBottom: '1px solid', borderColor: 'divider', flexWrap: 'wrap' }}>
              <Tabs value={view} onChange={(_, v) => setView(v)} sx={{ minHeight: 44 }}>
                <Tab value="code" label="HTML Code" icon={<IconCode size={16} />} iconPosition="start" sx={{ minHeight: 44 }} />
                <Tab value="preview" label="Live Preview" icon={<IconEye size={16} />} iconPosition="start" sx={{ minHeight: 44 }} />
              </Tabs>
              <Box sx={{ flex: 1 }} />
              {view === 'preview' ? (
                <ToggleButtonGroup
                  size="small"
                  exclusive
                  value={device}
                  onChange={(_, v) => v && setDevice(v)}
                  aria-label="Preview width">
                  <ToggleButton value="desktop" aria-label="Desktop">
                    <IconDeviceDesktop size={16} />
                  </ToggleButton>
                  <ToggleButton value="tablet" aria-label="Tablet">
                    <IconDeviceTablet size={16} />
                  </ToggleButton>
                  <ToggleButton value="mobile" aria-label="Mobile">
                    <IconDeviceMobile size={16} />
                  </ToggleButton>
                </ToggleButtonGroup>
              ) : (
                <Typography variant="caption" color={htmlBytes > MAX_CUSTOM_PAGE_HTML_BYTES ? 'error' : 'textSecondary'}>
                  {(htmlBytes / 1024).toFixed(1)} KB
                </Typography>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept=".html,.htm,text/html"
                style={{ display: 'none' }}
                onChange={(e) => {
                  handleHtmlFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
              <Button
                size="small"
                variant="outlined"
                startIcon={<IconFileUpload size={16} />}
                onClick={() => fileInputRef.current?.click()}>
                Upload .html
              </Button>
            </Stack>

            {view === 'code' ? (
              <Box
                component="textarea"
                aria-label="HTML code"
                spellCheck={false}
                value={draft.html_content}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => update({ html_content: e.target.value })}
                onKeyDown={handleEditorKeyDown}
                placeholder="Paste or write your full HTML document here, or upload an .html file."
                sx={{
                  flex: 1,
                  width: '100%',
                  resize: 'none',
                  border: 0,
                  outline: 0,
                  p: 2,
                  fontFamily: 'monospace',
                  fontSize: 13,
                  lineHeight: 1.6,
                  tabSize: 2,
                  whiteSpace: 'pre',
                  overflow: 'auto',
                  bgcolor: 'grey.900',
                  color: 'grey.100',
                }}
              />
            ) : (
              <Box sx={{ flex: 1, bgcolor: 'grey.100', display: 'flex', justifyContent: 'center', overflow: 'auto' }}>
                <Box
                  component="iframe"
                  title="Custom page preview"
                  srcDoc={previewDoc}
                  // No allow-same-origin: preview scripts cannot touch the admin session.
                  sandbox="allow-scripts allow-forms allow-popups allow-modals"
                  sx={{
                    width: PREVIEW_WIDTHS[device],
                    maxWidth: '100%',
                    height: '100%',
                    border: 0,
                    bgcolor: '#fff',
                    boxShadow: device === 'desktop' ? 'none' : 3,
                  }}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Dialog>
  );
}
