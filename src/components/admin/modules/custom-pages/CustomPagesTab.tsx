'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { IconCopy, IconEdit, IconExternalLink, IconFileCode, IconPlus, IconTrash } from '@tabler/icons-react';
import { deleteCustomPage, getCustomPageForEdit } from '@/app/(admin)/admin/actions/custom-pages';
import type { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import type { CustomPageSummary } from '@/lib/data/types';
import CustomPageEditorDialog, { CustomPageDraft, emptyCustomPageDraft } from './CustomPageEditorDialog';
import { useSiteOrigin } from './useSiteOrigin';

interface CustomPagesTabProps {
  pages: CustomPageSummary[];
  onFeedback: (feedback: FeedbackState) => void;
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' });

export default function CustomPagesTab({ pages, onFeedback }: CustomPagesTabProps) {
  const router = useRouter();
  const origin = useSiteOrigin();
  const [editor, setEditor] = useState<{ key: string; draft: CustomPageDraft } | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CustomPageSummary | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openNew = () => setEditor({ key: `new-${Date.now()}`, draft: emptyCustomPageDraft() });

  const openEdit = async (page: CustomPageSummary) => {
    setLoadingId(page.id);
    try {
      const row = await getCustomPageForEdit(page.id);
      setEditor({
        key: row.id,
        draft: {
          id: row.id,
          title: row.title,
          slug: row.slug,
          html_content: row.html_content,
          meta_title: row.meta_title ?? '',
          meta_description: row.meta_description ?? '',
          no_index: row.no_index,
          is_published: row.is_published,
        },
      });
    } catch (err) {
      onFeedback({ open: true, message: err instanceof Error ? err.message : 'Could not load page.', severity: 'error' });
    } finally {
      setLoadingId(null);
    }
  };

  const copyUrl = async (slug: string) => {
    try {
      await navigator.clipboard.writeText(`${origin}/${slug}`);
      onFeedback({ open: true, message: `Copied ${origin}/${slug}`, severity: 'success' });
    } catch {
      onFeedback({ open: true, message: 'Clipboard is blocked by the browser.', severity: 'error' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) {
      return;
    }
    setDeleting(true);
    try {
      await deleteCustomPage(deleteTarget.id);
      setDeleteTarget(null);
      onFeedback({ open: true, message: `Custom page /${deleteTarget.slug} deleted.`, severity: 'success' });
      router.refresh();
    } catch (err) {
      onFeedback({ open: true, message: err instanceof Error ? err.message : 'Delete failed.', severity: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2} spacing={2}>
        <Typography variant="body2" color="textSecondary">
          Standalone HTML pages served at the root of your domain (e.g. /offer-page). Changes go live as soon as you
          save.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<IconPlus size={18} />}
          onClick={openNew}
          sx={{ flexShrink: 0 }}>
          New Custom Page
        </Button>
      </Stack>

      {pages.length === 0 ? (
        <Stack
          alignItems="center"
          spacing={1.5}
          sx={{ py: 6, border: '1px dashed', borderColor: 'divider', borderRadius: 2, textAlign: 'center' }}>
          <IconFileCode size={36} stroke={1.5} />
          <Typography variant="h6">No custom pages yet</Typography>
          <Typography variant="body2" color="textSecondary" maxWidth={420}>
            Upload an .html file or paste your HTML to publish a landing page like /offer-page in minutes.
          </Typography>
          <Button variant="outlined" startIcon={<IconPlus size={18} />} onClick={openNew}>
            Create your first page
          </Button>
        </Stack>
      ) : (
        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Page Name</TableCell>
                <TableCell>URL</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Last Updated</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pages.map((page) => (
                <TableRow key={page.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{page.title}</TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        /{page.slug}
                      </Typography>
                      <Tooltip title="Copy full URL">
                        <IconButton size="small" aria-label={`Copy URL for ${page.title}`} onClick={() => copyUrl(page.slug)}>
                          <IconCopy size={16} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={page.is_published ? 'Open live page' : 'Draft pages return 404 until published'}>
                        <span>
                          <IconButton
                            size="small"
                            aria-label={`Open ${page.title} in new tab`}
                            component="a"
                            href={`/${page.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            disabled={!page.is_published}>
                            <IconExternalLink size={16} />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={0.5}>
                      <Chip
                        label={page.is_published ? 'Published' : 'Draft'}
                        size="small"
                        color={page.is_published ? 'success' : 'default'}
                      />
                      {page.no_index ? <Chip label="noindex" size="small" variant="outlined" /> : null}
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="textSecondary" noWrap>
                      {dateFormat.format(new Date(page.updated_at))}
                    </Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <IconButton
                      size="small"
                      color="primary"
                      aria-label={`Edit ${page.title}`}
                      disabled={loadingId === page.id}
                      onClick={() => openEdit(page)}>
                      {loadingId === page.id ? <CircularProgress size={16} /> : <IconEdit size={18} />}
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      aria-label={`Delete ${page.title}`}
                      onClick={() => setDeleteTarget(page)}>
                      <IconTrash size={18} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      )}

      {editor ? (
        <CustomPageEditorDialog
          key={editor.key}
          initial={editor.draft}
          onClose={() => setEditor(null)}
          onSaved={(message) => {
            setEditor(null);
            onFeedback({ open: true, message, severity: 'success' });
            router.refresh();
          }}
        />
      ) : null}

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete Custom Page?"
        description={`Permanently delete "${deleteTarget?.title || ''}"? /${deleteTarget?.slug || ''} will return 404 immediately.`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </Box>
  );
}
