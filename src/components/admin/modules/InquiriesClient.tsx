'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { IconBrandWhatsapp, IconEye, IconTrash } from '@tabler/icons-react';
import {
  deleteConsultationInquiry,
  updateConsultationInquiry,
} from '@/app/(admin)/admin/actions/inquiries';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import type { ConsultationInquiryRow } from '@/lib/data/types';

const STATUS_TABS = ['all', 'new', 'contacted', 'qualified', 'closed', 'archived'] as const;

const STATUS_CHIP_COLOR = {
  new: 'primary',
  contacted: 'info',
  qualified: 'success',
  closed: 'default',
  archived: 'default',
} as const;

export default function InquiriesClient({ initialRows }: { initialRows: ConsultationInquiryRow[] }) {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_TABS)[number]>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ConsultationInquiryRow | null>(null);
  const [editStatus, setEditStatus] = useState<ConsultationInquiryRow['status']>('new');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ConsultationInquiryRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  const filtered = useMemo(() => {
    return initialRows.filter((row) => {
      const matchesStatus = statusFilter === 'all' || row.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        row.full_name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.phone.toLowerCase().includes(q) ||
        row.service_of_interest.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [initialRows, statusFilter, search]);

  const openDetails = (row: ConsultationInquiryRow) => {
    setSelected(row);
    setEditStatus(row.status);
    setEditNotes(row.admin_notes || '');
  };

  const handleSave = async () => {
    if (!selected) {
      return;
    }
    setSaving(true);
    try {
      await updateConsultationInquiry({
        id: selected.id,
        status: editStatus,
        admin_notes: editNotes,
      });
      setFeedback({ open: true, message: 'Inquiry updated.', severity: 'success' });
      setSelected(null);
      router.refresh();
    } catch (err) {
      setFeedback({
        open: true,
        message: err instanceof Error ? err.message : 'Update failed.',
        severity: 'error',
      });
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
      await deleteConsultationInquiry(deleteTarget.id);
      setFeedback({ open: true, message: 'Inquiry deleted.', severity: 'success' });
      setDeleteTarget(null);
      if (selected?.id === deleteTarget.id) {
        setSelected(null);
      }
      router.refresh();
    } catch (err) {
      setFeedback({
        open: true,
        message: err instanceof Error ? err.message : 'Delete failed.',
        severity: 'error',
      });
    } finally {
      setDeleting(false);
    }
  };

  const buildWhatsappHref = (row: ConsultationInquiryRow) => {
    const cleanPhone = row.phone.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${row.full_name}, thank you for contacting Source 365 regarding ${row.service_of_interest}.`,
    );
    return `https://wa.me/${cleanPhone}?text=${msg}`;
  };

  return (
    <PageContainer title="Consultation Inquiries — Source 365 Admin" description="Manage contact form inquiries">
      <DashboardCard
        title="Consultation Inquiries"
        subtitle="Track leads from Contact Us and qualify prospects">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ md: 'center' }}
          mb={3}>
          <Tabs
            value={statusFilter}
            onChange={(_, v) => setStatusFilter(v)}
            variant="scrollable"
            scrollButtons="auto">
            {STATUS_TABS.map((tab) => (
              <Tab key={tab} value={tab} label={tab.toUpperCase()} />
            ))}
          </Tabs>

          <CustomTextField
            size="small"
            placeholder="Search name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ minWidth: 260 }}
          />
        </Stack>

        {filtered.length === 0 ? (
          <Typography color="textSecondary" py={4} textAlign="center">
            No consultation inquiries match the current filter.
          </Typography>
        ) : (
          <Box sx={{ overflowX: 'auto' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Contact</TableCell>
                  <TableCell>Phone / Email</TableCell>
                  <TableCell>Service of Interest</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Submitted</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((row) => (
                  <TableRow key={row.id} hover>
                    <TableCell>
                      <Typography variant="subtitle2" fontWeight={600}>
                        {row.full_name}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{row.phone}</Typography>
                      <Typography variant="caption" color="textSecondary">
                        {row.email}
                      </Typography>
                    </TableCell>
                    <TableCell>{row.service_of_interest}</TableCell>
                    <TableCell>
                      <Chip label={row.status.toUpperCase()} size="small" color={STATUS_CHIP_COLOR[row.status]} />
                    </TableCell>
                    <TableCell>{new Date(row.created_at).toLocaleString()}</TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                        <IconButton size="small" color="primary" onClick={() => openDetails(row)} aria-label="View inquiry">
                          <IconEye size={18} />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => setDeleteTarget(row)}
                          aria-label="Delete inquiry">
                          <IconTrash size={18} />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        )}
      </DashboardCard>

      <Drawer
        anchor="right"
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        slotProps={{ paper: { sx: { width: { xs: '100%', sm: 440 }, p: 3 } } }}>
        {selected ? (
          <Box>
            <Typography variant="h4" mb={0.5}>
              {selected.full_name}
            </Typography>
            <Typography variant="body2" color="textSecondary" mb={2}>
              {selected.service_of_interest} &middot; {new Date(selected.created_at).toLocaleString()}
            </Typography>
            <Divider sx={{ mb: 2.5 }} />

            <Stack spacing={1.5} mb={3}>
              <Box>
                <Typography variant="caption" color="textSecondary">
                  Phone / WhatsApp
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {selected.phone}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="textSecondary">
                  Email Address
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {selected.email}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="textSecondary">
                  Project Details / Inquiry
                </Typography>
                <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', mt: 0.5 }}>
                  {selected.project_details}
                </Typography>
              </Box>
            </Stack>

            <Button
              component="a"
              href={buildWhatsappHref(selected)}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              color="success"
              fullWidth
              startIcon={<IconBrandWhatsapp size={18} />}
              sx={{ mb: 2 }}>
              Reply via WhatsApp
            </Button>

            <CustomFormLabel>Qualification Status</CustomFormLabel>
            <Select
              fullWidth
              size="small"
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value as ConsultationInquiryRow['status'])}>
              {STATUS_TABS.filter((t) => t !== 'all').map((s) => (
                <MenuItem key={s} value={s}>
                  {s.toUpperCase()}
                </MenuItem>
              ))}
            </Select>

            <CustomFormLabel>Internal Admin Notes</CustomFormLabel>
            <CustomTextField
              fullWidth
              multiline
              rows={4}
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              placeholder="Call summary, follow-up schedule, assigned Key Account Manager..."
            />

            <Stack direction="row" spacing={1.5} mt={3}>
              <Button variant="outlined" color="inherit" onClick={() => setSelected(null)} fullWidth>
                Close
              </Button>
              <Button variant="contained" color="primary" onClick={handleSave} disabled={saving} fullWidth>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </Stack>
          </Box>
        ) : null}
      </Drawer>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete Consultation Inquiry?"
        description={`Remove the inquiry from ${deleteTarget?.full_name || 'this contact'} permanently?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
      <AdminFeedbackSnackbar feedback={feedback} onClose={() => setFeedback((f) => ({ ...f, open: false }))} />
    </PageContainer>
  );
}
