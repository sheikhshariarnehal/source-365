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
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import { deleteTeamMember, saveTeamMember } from '@/app/(admin)/admin/actions/team';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import MediaUploader from '@/components/admin/MediaUploader';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import type { TeamMemberRow } from '@/lib/data/types';

export default function TeamClient({ initialMembers }: { initialMembers: TeamMemberRow[] }) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TeamMemberRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('Dhaka, Bangladesh');
  const [avatarUrl, setAvatarUrl] = useState('/images/ns-avatar-2.png');
  const [linkedin, setLinkedin] = useState('');
  const [facebook, setFacebook] = useState('');
  const [github, setGithub] = useState('');
  const [dribbble, setDribbble] = useState('');
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);

  const openNew = () => {
    setEditingId(undefined);
    setName('');
    setRole('');
    setLocation('Dhaka, Bangladesh');
    setAvatarUrl('/images/ns-avatar-2.png');
    setLinkedin('');
    setFacebook('');
    setGithub('');
    setDribbble('');
    setDisplayOrder(initialMembers.length + 1);
    setIsPublished(true);
    setDialogOpen(true);
  };

  const openEdit = (m: TeamMemberRow) => {
    setEditingId(m.id);
    setName(m.name);
    setRole(m.role);
    setLocation(m.location);
    setAvatarUrl(m.avatar_url);
    setLinkedin(m.social_links?.linkedin || '');
    setFacebook(m.social_links?.facebook || '');
    setGithub(m.social_links?.github || '');
    setDribbble(m.social_links?.dribbble || '');
    setDisplayOrder(m.display_order);
    setIsPublished(m.is_published);
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveTeamMember({
        id: editingId,
        name,
        role,
        location,
        avatar_url: avatarUrl,
        social_links: { linkedin, facebook, github, dribbble },
        display_order: Number(displayOrder) || 0,
        is_published: isPublished,
      });
      setDialogOpen(false);
      setFeedback({ open: true, message: 'Team member saved.', severity: 'success' });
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
      await deleteTeamMember(deleteTarget.id);
      setDeleteTarget(null);
      setFeedback({ open: true, message: 'Team member deleted.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Delete failed.', severity: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <PageContainer title="Team Members — Source 365 Admin" description="Manage About Us team members">
      <DashboardCard
        title="Our Team"
        subtitle="Manage team member profiles shown on /about"
        action={
          <Button variant="contained" color="primary" startIcon={<IconPlus size={18} />} onClick={openNew}>
            Add Member
          </Button>
        }>
        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order</TableCell>
                <TableCell>Member</TableCell>
                <TableCell>Role &amp; Location</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {initialMembers.map((m) => (
                <TableRow key={m.id} hover>
                  <TableCell>{m.display_order}</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar src={m.avatar_url} alt={m.name} />
                      <Typography variant="subtitle2" fontWeight={600}>
                        {m.name}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{m.role}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      {m.location}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={m.is_published ? 'Published' : 'Hidden'} size="small" color={m.is_published ? 'success' : 'default'} />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" color="primary" onClick={() => openEdit(m)}>
                      <IconEdit size={18} />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => setDeleteTarget(m)}>
                      <IconTrash size={18} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </DashboardCard>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSave}>
          <DialogTitle>{editingId ? 'Edit Team Member' : 'Add Team Member'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>Full Name</CustomFormLabel>
                <CustomTextField fullWidth required value={name} onChange={(e) => setName(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>Role / Title</CustomFormLabel>
                <CustomTextField fullWidth required value={role} onChange={(e) => setRole(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <CustomFormLabel>Location</CustomFormLabel>
                <CustomTextField fullWidth required value={location} onChange={(e) => setLocation(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomFormLabel>Order</CustomFormLabel>
                <CustomTextField fullWidth type="number" value={displayOrder} onChange={(e) => setDisplayOrder(Number(e.target.value))} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <MediaUploader label="Profile Photo" value={avatarUrl} onChange={setAvatarUrl} bucket="images" folder="team" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>LinkedIn URL</CustomFormLabel>
                <CustomTextField fullWidth size="small" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>Facebook URL</CustomFormLabel>
                <CustomTextField fullWidth size="small" value={facebook} onChange={(e) => setFacebook(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>GitHub URL</CustomFormLabel>
                <CustomTextField fullWidth size="small" value={github} onChange={(e) => setGithub(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomFormLabel>Dribbble URL</CustomFormLabel>
                <CustomTextField fullWidth size="small" value={dribbble} onChange={(e) => setDribbble(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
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
              {saving ? 'Saving...' : 'Save Member'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete Team Member?"
        description={`Remove ${deleteTarget?.name || ''} from the team directory?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
      <AdminFeedbackSnackbar feedback={feedback} onClose={() => setFeedback((f) => ({ ...f, open: false }))} />
    </PageContainer>
  );
}
