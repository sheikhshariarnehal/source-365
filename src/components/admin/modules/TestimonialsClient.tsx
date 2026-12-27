'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Avatar from '@mui/material/Avatar';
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
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import {
  deleteClientReview,
  deletePartnerStory,
  saveClientReview,
  savePartnerStory,
} from '@/app/(admin)/admin/actions/testimonials';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import MediaUploader from '@/components/admin/MediaUploader';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import type { ClientReviewRow, PartnerStoryRow } from '@/lib/data/types';

export default function TestimonialsClient({
  stories,
  reviews,
}: {
  stories: PartnerStoryRow[];
  reviews: ClientReviewRow[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<'stories' | 'reviews'>('stories');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  const [storyDialog, setStoryDialog] = useState(false);
  const [storyId, setStoryId] = useState<string | undefined>(undefined);
  const [sName, setSName] = useState('');
  const [sRole, setSRole] = useState('');
  const [sCompany, setSCompany] = useState('');
  const [sDuration, setSDuration] = useState('0:55');
  const [sPoster, setSPoster] = useState('/images/testimonials/partner-1.png');
  const [sVideo, setSVideo] = useState('');
  const [sHeadline, setSHeadline] = useState('');
  const [sFullQuote, setSFullQuote] = useState('');
  const [sCapLead, setSCapLead] = useState('');
  const [sCapHighlight, setSCapHighlight] = useState('');
  const [sOrder, setSOrder] = useState(1);
  const [sPublished, setSPublished] = useState(true);
  const [sBusinessScaleUp, setSBusinessScaleUp] = useState(false);

  const [reviewDialog, setReviewDialog] = useState(false);
  const [reviewId, setReviewId] = useState<string | undefined>(undefined);
  const [rName, setRName] = useState('');
  const [rPosition, setRPosition] = useState('');
  const [rCompany, setRCompany] = useState('');
  const [rQuote, setRQuote] = useState('');
  const [rAvatar, setRAvatar] = useState('/images/ns-avatar-1.png');
  const [rOrder, setROrder] = useState(1);
  const [rPublished, setRPublished] = useState(true);

  const [deleteTarget, setDeleteTarget] = useState<{ kind: 'story' | 'review'; id: string; label: string } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openNewStory = () => {
    setStoryId(undefined);
    setSName('');
    setSRole('');
    setSCompany('');
    setSDuration('0:55');
    setSPoster('/images/testimonials/partner-1.png');
    setSVideo('');
    setSHeadline('');
    setSFullQuote('');
    setSCapLead('');
    setSCapHighlight('');
    setSOrder(stories.length + 1);
    setSPublished(true);
    setSBusinessScaleUp(false);
    setStoryDialog(true);
  };

  const openEditStory = (s: PartnerStoryRow) => {
    setStoryId(s.id);
    setSName(s.name);
    setSRole(s.role);
    setSCompany(s.company);
    setSDuration(s.duration);
    setSPoster(s.poster_image_url);
    setSVideo(s.video_url || '');
    setSHeadline(s.headline_quote);
    setSFullQuote(s.full_quote);
    setSCapLead(s.caption_lead);
    setSCapHighlight(s.caption_highlight);
    setSOrder(s.display_order);
    setSPublished(s.is_published);
    setSBusinessScaleUp(s.show_on_business_scale_up ?? false);
    setStoryDialog(true);
  };

  const openNewReview = () => {
    setReviewId(undefined);
    setRName('');
    setRPosition('');
    setRCompany('');
    setRQuote('');
    setRAvatar('/images/ns-avatar-1.png');
    setROrder(reviews.length + 1);
    setRPublished(true);
    setReviewDialog(true);
  };

  const openEditReview = (r: ClientReviewRow) => {
    setReviewId(r.id);
    setRName(r.name);
    setRPosition(r.position);
    setRCompany(r.company);
    setRQuote(r.quote);
    setRAvatar(r.avatar_url);
    setROrder(r.display_order);
    setRPublished(r.is_published);
    setReviewDialog(true);
  };

  const handleSaveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await savePartnerStory({
        id: storyId,
        name: sName,
        role: sRole,
        company: sCompany,
        duration: sDuration,
        poster_image_url: sPoster,
        video_url: sVideo || null,
        headline_quote: sHeadline,
        full_quote: sFullQuote,
        caption_lead: sCapLead,
        caption_highlight: sCapHighlight,
        display_order: Number(sOrder) || 0,
        is_published: sPublished,
        show_on_business_scale_up: sBusinessScaleUp,
      });
      setStoryDialog(false);
      setFeedback({ open: true, message: 'Partner Story saved and Homepage cache refreshed.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Save failed.', severity: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveClientReview({
        id: reviewId,
        name: rName,
        position: rPosition,
        company: rCompany,
        quote: rQuote,
        avatar_url: rAvatar,
        display_order: Number(rOrder) || 0,
        is_published: rPublished,
      });
      setReviewDialog(false);
      setFeedback({ open: true, message: 'Client Review saved and About Us cache refreshed.', severity: 'success' });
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
      if (deleteTarget.kind === 'story') {
        await deletePartnerStory(deleteTarget.id);
      } else {
        await deleteClientReview(deleteTarget.id);
      }
      setDeleteTarget(null);
      setFeedback({ open: true, message: 'Item deleted.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Delete failed.', severity: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <PageContainer title="Testimonials — Source 365 Admin" description="Manage Partner Stories and Client Reviews">
      <DashboardCard
        title="Testimonials"
        subtitle="Manage Homepage Partner Video Stories and About Us Client Reviews"
        action={
          <Button
            variant="contained"
            color="primary"
            startIcon={<IconPlus size={18} />}
            onClick={tab === 'stories' ? openNewStory : openNewReview}>
            {tab === 'stories' ? 'Add Partner Story' : 'Add Client Review'}
          </Button>
        }>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
          <Tab value="stories" label={`Partner Stories (Video) (${stories.length})`} />
          <Tab value="reviews" label={`Client Reviews (About Us) (${reviews.length})`} />
        </Tabs>

        {tab === 'stories' ? (
          <Box sx={{ overflowX: 'auto' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Order</TableCell>
                  <TableCell>Speaker &amp; Company</TableCell>
                  <TableCell>Headline Quote</TableCell>
                  <TableCell>Video</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stories.map((s) => (
                  <TableRow key={s.id} hover>
                    <TableCell>{s.display_order}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar src={s.poster_image_url} alt={s.name} />
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {s.name}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {s.company} &middot; {s.duration}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ maxWidth: 280 }}>
                      <Typography variant="body2" noWrap>
                        {s.headline_quote}
                      </Typography>
                    </TableCell>
                    <TableCell>{s.video_url ? <Chip label="MP4 Linked" size="small" color="info" /> : 'Poster'}</TableCell>
                    <TableCell>
                      <Chip label={s.is_published ? 'Published' : 'Hidden'} size="small" color={s.is_published ? 'success' : 'default'} />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small" color="primary" onClick={() => openEditStory(s)}>
                        <IconEdit size={18} />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setDeleteTarget({ kind: 'story', id: s.id, label: s.name })}>
                        <IconTrash size={18} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        ) : (
          <Box sx={{ overflowX: 'auto' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Order</TableCell>
                  <TableCell>Client</TableCell>
                  <TableCell>Quote</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {reviews.map((r) => (
                  <TableRow key={r.id} hover>
                    <TableCell>{r.display_order}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar src={r.avatar_url} alt={r.name} />
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {r.name}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {r.position} {r.company ? `@ ${r.company}` : ''}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ maxWidth: 320 }}>
                      <Typography variant="body2" noWrap>
                        {r.quote}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={r.is_published ? 'Published' : 'Hidden'} size="small" color={r.is_published ? 'success' : 'default'} />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small" color="primary" onClick={() => openEditReview(r)}>
                        <IconEdit size={18} />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setDeleteTarget({ kind: 'review', id: r.id, label: r.name })}>
                        <IconTrash size={18} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        )}
      </DashboardCard>

      {/* Partner Story Dialog */}
      <Dialog open={storyDialog} onClose={() => setStoryDialog(false)} maxWidth="md" fullWidth>
        <form onSubmit={handleSaveStory}>
          <DialogTitle>{storyId ? 'Edit Partner Story' : 'Add Partner Story'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomFormLabel>Speaker Name</CustomFormLabel>
                <CustomTextField fullWidth required value={sName} onChange={(e) => setSName(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomFormLabel>Company</CustomFormLabel>
                <CustomTextField fullWidth required value={sCompany} onChange={(e) => setSCompany(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomFormLabel>Video Duration</CustomFormLabel>
                <CustomTextField fullWidth required value={sDuration} onChange={(e) => setSDuration(e.target.value)} placeholder="0:54" />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <CustomFormLabel>Speaker Role Line</CustomFormLabel>
                <CustomTextField fullWidth required value={sRole} onChange={(e) => setSRole(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <MediaUploader label="Portrait Poster Image" value={sPoster} onChange={setSPoster} bucket="images" folder="testimonials" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <MediaUploader label="Video File (optional MP4/WebM)" value={sVideo} onChange={setSVideo} bucket="videos" folder="testimonials" />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <CustomFormLabel>Headline Quote</CustomFormLabel>
                <CustomTextField fullWidth required value={sHeadline} onChange={(e) => setSHeadline(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <CustomFormLabel>Full Card Quote</CustomFormLabel>
                <CustomTextField fullWidth required multiline rows={2} value={sFullQuote} onChange={(e) => setSFullQuote(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>Caption Lead Text</CustomFormLabel>
                <CustomTextField fullWidth value={sCapLead} onChange={(e) => setSCapLead(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>Caption Highlight Pill</CustomFormLabel>
                <CustomTextField fullWidth value={sCapHighlight} onChange={(e) => setSCapHighlight(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomFormLabel>Order</CustomFormLabel>
                <CustomTextField fullWidth type="number" value={sOrder} onChange={(e) => setSOrder(Number(e.target.value))} />
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }} display="flex" alignItems="flex-end">
                <Stack>
                  <FormControlLabel
                    control={<Switch checked={sPublished} onChange={(e) => setSPublished(e.target.checked)} />}
                    label="Published"
                  />
                  <FormControlLabel
                    control={<Switch checked={sBusinessScaleUp} onChange={(e) => setSBusinessScaleUp(e.target.checked)} />}
                    label="Show on Business Scale-Up"
                  />
                </Stack>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setStoryDialog(false)} color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Partner Story'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Client Review Dialog */}
      <Dialog open={reviewDialog} onClose={() => setReviewDialog(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSaveReview}>
          <DialogTitle>{reviewId ? 'Edit Client Review' : 'Add Client Review'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>Client Name</CustomFormLabel>
                <CustomTextField fullWidth required value={rName} onChange={(e) => setRName(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>Position</CustomFormLabel>
                <CustomTextField fullWidth required value={rPosition} onChange={(e) => setRPosition(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <CustomFormLabel>Company</CustomFormLabel>
                <CustomTextField fullWidth value={rCompany} onChange={(e) => setRCompany(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomFormLabel>Order</CustomFormLabel>
                <CustomTextField fullWidth type="number" value={rOrder} onChange={(e) => setROrder(Number(e.target.value))} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <MediaUploader label="Avatar Image" value={rAvatar} onChange={setRAvatar} bucket="images" folder="reviews" />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <CustomFormLabel>Review Quote</CustomFormLabel>
                <CustomTextField fullWidth required multiline rows={3} value={rQuote} onChange={(e) => setRQuote(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControlLabel
                  control={<Switch checked={rPublished} onChange={(e) => setRPublished(e.target.checked)} />}
                  label="Published"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setReviewDialog(false)} color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Review'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete Item?"
        description={`Delete "${deleteTarget?.label || ''}" permanently?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
      <AdminFeedbackSnackbar feedback={feedback} onClose={() => setFeedback((f) => ({ ...f, open: false }))} />
    </PageContainer>
  );
}
