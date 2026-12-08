'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import { deleteBlogPost, saveBlogPost } from '@/app/(admin)/admin/actions/blogs';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import MediaUploader from '@/components/admin/MediaUploader';
import RichTextEditor from '@/components/admin/RichTextEditor';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import type { BlogPostRow } from '@/lib/data/types';

export default function BlogsClient({ initialPosts }: { initialPosts: BlogPostRow[] }) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<BlogPostRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [tag, setTag] = useState('Growth');
  const [author, setAuthor] = useState('Source 365 Editorial');
  const [readTime, setReadTime] = useState('5 min read');
  const [publishDate, setPublishDate] = useState(new Date().toISOString().slice(0, 10));
  const [thumbnailUrl, setThumbnailUrl] = useState('/images/portfolio/growth-scaleup.png');
  const [description, setDescription] = useState('');
  const [contentHtml, setContentHtml] = useState('<p></p>');
  const [isPublished, setIsPublished] = useState(true);

  const openNew = () => {
    setEditingId(undefined);
    setTitle('');
    setSlug('');
    setTag('Growth');
    setAuthor('Source 365 Editorial');
    setReadTime('5 min read');
    setPublishDate(new Date().toISOString().slice(0, 10));
    setThumbnailUrl('/images/portfolio/growth-scaleup.png');
    setDescription('');
    setContentHtml('<h2>Overview</h2><p>Write your article insights here...</p>');
    setIsPublished(true);
    setDialogOpen(true);
  };

  const openEdit = (post: BlogPostRow) => {
    setEditingId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setTag(post.tag);
    setAuthor(post.author);
    setReadTime(post.read_time);
    setPublishDate(post.publish_date);
    setThumbnailUrl(post.thumbnail_url);
    setDescription(post.description);
    setContentHtml(post.content_html);
    setIsPublished(post.is_published);
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveBlogPost({
        id: editingId,
        slug:
          slug.trim() ||
          title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        title,
        tag,
        author,
        author_image_url: '/images/ns-avatar-1.png',
        thumbnail_url: thumbnailUrl,
        description,
        content_html: contentHtml,
        read_time: readTime,
        publish_date: publishDate,
        is_published: isPublished,
      });
      setDialogOpen(false);
      setFeedback({ open: true, message: 'Blog article saved and cache refreshed.', severity: 'success' });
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
      await deleteBlogPost(deleteTarget.id);
      setDeleteTarget(null);
      setFeedback({ open: true, message: 'Blog article deleted.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Delete failed.', severity: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <PageContainer title="Blog Articles — Source 365 Admin" description="Manage blog insights">
      <DashboardCard
        title="Blog Articles"
        subtitle="Write and publish growth, tracking, and engineering insights with Tiptap"
        action={
          <Button variant="contained" color="primary" startIcon={<IconPlus size={18} />} onClick={openNew}>
            New Article
          </Button>
        }>
        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Tag</TableCell>
                <TableCell>Author</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {initialPosts.map((post) => (
                <TableRow key={post.id} hover>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {post.title}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      /{post.slug}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={post.tag} size="small" variant="outlined" />
                  </TableCell>
                  <TableCell>{post.author}</TableCell>
                  <TableCell>{post.publish_date}</TableCell>
                  <TableCell>
                    <Chip
                      label={post.is_published ? 'Published' : 'Draft'}
                      size="small"
                      color={post.is_published ? 'success' : 'default'}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      <IconButton size="small" color="primary" onClick={() => openEdit(post)} aria-label="Edit article">
                        <IconEdit size={18} />
                      </IconButton>
                      <IconButton size="small" color="error" onClick={() => setDeleteTarget(post)} aria-label="Delete article">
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
          <DialogTitle>{editingId ? 'Edit Article' : 'New Article'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 8 }}>
                <CustomFormLabel>Article Title</CustomFormLabel>
                <CustomTextField fullWidth required value={title} onChange={(e) => setTitle(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <CustomFormLabel>Slug</CustomFormLabel>
                <CustomTextField fullWidth required value={slug} onChange={(e) => setSlug(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <CustomFormLabel>Category Tag</CustomFormLabel>
                <CustomTextField fullWidth required value={tag} onChange={(e) => setTag(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <CustomFormLabel>Author</CustomFormLabel>
                <CustomTextField fullWidth required value={author} onChange={(e) => setAuthor(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <CustomFormLabel>Read Time</CustomFormLabel>
                <CustomTextField fullWidth required value={readTime} onChange={(e) => setReadTime(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <CustomFormLabel>Publish Date</CustomFormLabel>
                <CustomTextField fullWidth type="date" required value={publishDate} onChange={(e) => setPublishDate(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <CustomFormLabel>Short Summary</CustomFormLabel>
                <CustomTextField fullWidth required multiline rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <MediaUploader label="Cover Thumbnail" value={thumbnailUrl} onChange={setThumbnailUrl} bucket="images" folder="blog" />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <RichTextEditor value={contentHtml} onChange={setContentHtml} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControlLabel
                  control={<Switch checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />}
                  label="Published on Website"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setDialogOpen(false)} color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Article'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete Article?"
        description={`Delete "${deleteTarget?.title || ''}" permanently?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
      <AdminFeedbackSnackbar feedback={feedback} onClose={() => setFeedback((f) => ({ ...f, open: false }))} />
    </PageContainer>
  );
}
