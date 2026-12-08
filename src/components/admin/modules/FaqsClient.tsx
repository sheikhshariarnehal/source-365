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
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import {
  deleteFaqCategory,
  deleteFaqItem,
  saveFaqCategory,
  saveFaqItem,
} from '@/app/(admin)/admin/actions/faqs';
import AdminFeedbackSnackbar, { FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import ConfirmDeleteDialog from '@/components/admin/ConfirmDeleteDialog';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import type { FaqCategoryRow, FaqItemRow } from '@/lib/data/types';

export default function FaqsClient({
  categories,
  items,
}: {
  categories: FaqCategoryRow[];
  items: FaqItemRow[];
}) {
  const router = useRouter();
  const [selectedCatId, setSelectedCatId] = useState<string>(categories[0]?.id || '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ open: false, message: '', severity: 'success' });

  const [catDialog, setCatDialog] = useState(false);
  const [catId, setCatId] = useState<string | undefined>(undefined);
  const [catTitle, setCatTitle] = useState('');
  const [catSlug, setCatSlug] = useState('');
  const [catOrder, setCatOrder] = useState(1);
  const [catActive, setCatActive] = useState(true);

  const [itemDialog, setItemDialog] = useState(false);
  const [itemId, setItemId] = useState<string | undefined>(undefined);
  const [itemCatId, setItemCatId] = useState(selectedCatId);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [itemOrder, setItemOrder] = useState(1);
  const [itemPublished, setItemPublished] = useState(true);

  const [deleteTarget, setDeleteTarget] = useState<{ kind: 'cat' | 'item'; id: string; label: string } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filteredItems = useMemo(
    () => items.filter((item) => !selectedCatId || item.category_id === selectedCatId),
    [items, selectedCatId],
  );

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveFaqCategory({
        id: catId,
        title: catTitle,
        slug:
          catSlug.trim() ||
          catTitle
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        display_order: Number(catOrder) || 0,
        is_active: catActive,
      });
      setCatDialog(false);
      setFeedback({ open: true, message: 'FAQ Category saved.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Save failed.', severity: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveFaqItem({
        id: itemId,
        category_id: itemCatId,
        question,
        answer,
        display_order: Number(itemOrder) || 0,
        is_published: itemPublished,
      });
      setItemDialog(false);
      setFeedback({ open: true, message: 'FAQ question saved and /faq cache refreshed.', severity: 'success' });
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
      if (deleteTarget.kind === 'cat') {
        await deleteFaqCategory(deleteTarget.id);
      } else {
        await deleteFaqItem(deleteTarget.id);
      }
      setDeleteTarget(null);
      setFeedback({ open: true, message: 'Deleted cleanly.', severity: 'success' });
      router.refresh();
    } catch (err) {
      setFeedback({ open: true, message: err instanceof Error ? err.message : 'Delete failed.', severity: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <PageContainer title="FAQs — Source 365 Admin" description="Manage FAQ Categories and Q&A items">
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <DashboardCard
            title="Categories"
            subtitle="Tabs on /faq"
            action={
              <Button
                size="small"
                variant="contained"
                startIcon={<IconPlus size={16} />}
                onClick={() => {
                  setCatId(undefined);
                  setCatTitle('');
                  setCatSlug('');
                  setCatOrder(categories.length + 1);
                  setCatActive(true);
                  setCatDialog(true);
                }}>
                Add
              </Button>
            }>
            <List disablePadding>
              {categories.map((cat) => (
                <ListItemButton
                  key={cat.id}
                  selected={selectedCatId === cat.id}
                  onClick={() => setSelectedCatId(cat.id)}
                  sx={{ borderRadius: 1.5, mb: 0.5 }}>
                  <ListItemText
                    primary={cat.title}
                    secondary={`${items.filter((i) => i.category_id === cat.id).length} items`}
                  />
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCatId(cat.id);
                      setCatTitle(cat.title);
                      setCatSlug(cat.slug);
                      setCatOrder(cat.display_order);
                      setCatActive(cat.is_active);
                      setCatDialog(true);
                    }}>
                    <IconEdit size={16} />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget({ kind: 'cat', id: cat.id, label: cat.title });
                    }}>
                    <IconTrash size={16} />
                  </IconButton>
                </ListItemButton>
              ))}
            </List>
          </DashboardCard>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <DashboardCard
            title="Questions & Answers"
            subtitle="Reorder or edit FAQ accordion items"
            action={
              <Button
                variant="contained"
                color="primary"
                startIcon={<IconPlus size={18} />}
                disabled={categories.length === 0}
                onClick={() => {
                  setItemId(undefined);
                  setItemCatId(selectedCatId || categories[0]?.id || '');
                  setQuestion('');
                  setAnswer('');
                  setItemOrder(filteredItems.length + 1);
                  setItemPublished(true);
                  setItemDialog(true);
                }}>
                Add Question
              </Button>
            }>
            <Stack spacing={2}>
              {filteredItems.length === 0 ? (
                <Typography color="textSecondary" py={3} textAlign="center">
                  No questions in this category yet.
                </Typography>
              ) : (
                filteredItems.map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      p: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 2,
                    }}>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                        <Chip label={`#${item.display_order}`} size="small" />
                        <Chip
                          label={item.is_published ? 'Published' : 'Hidden'}
                          size="small"
                          color={item.is_published ? 'success' : 'default'}
                        />
                      </Stack>
                      <Typography variant="subtitle1" fontWeight={600}>
                        {item.question}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" mt={0.5}>
                        {item.answer}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={0.5} alignItems="flex-start">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => {
                          setItemId(item.id);
                          setItemCatId(item.category_id);
                          setQuestion(item.question);
                          setAnswer(item.answer);
                          setItemOrder(item.display_order);
                          setItemPublished(item.is_published);
                          setItemDialog(true);
                        }}>
                        <IconEdit size={18} />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setDeleteTarget({ kind: 'item', id: item.id, label: item.question })}>
                        <IconTrash size={18} />
                      </IconButton>
                    </Stack>
                  </Box>
                ))
              )}
            </Stack>
          </DashboardCard>
        </Grid>
      </Grid>

      <Dialog open={catDialog} onClose={() => setCatDialog(false)} maxWidth="xs" fullWidth>
        <form onSubmit={handleSaveCategory}>
          <DialogTitle>{catId ? 'Edit Category' : 'New FAQ Category'}</DialogTitle>
          <DialogContent dividers>
            <CustomFormLabel>Category Title</CustomFormLabel>
            <CustomTextField fullWidth required value={catTitle} onChange={(e) => setCatTitle(e.target.value)} />
            <CustomFormLabel>Slug</CustomFormLabel>
            <CustomTextField fullWidth value={catSlug} onChange={(e) => setCatSlug(e.target.value)} />
            <CustomFormLabel>Order</CustomFormLabel>
            <CustomTextField fullWidth type="number" value={catOrder} onChange={(e) => setCatOrder(Number(e.target.value))} />
            <Box mt={2}>
              <FormControlLabel
                control={<Switch checked={catActive} onChange={(e) => setCatActive(e.target.checked)} />}
                label="Visible on /faq"
              />
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setCatDialog(false)} color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" disabled={saving}>
              Save
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog open={itemDialog} onClose={() => setItemDialog(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSaveItem}>
          <DialogTitle>{itemId ? 'Edit FAQ Item' : 'New FAQ Item'}</DialogTitle>
          <DialogContent dividers>
            <CustomFormLabel>Category</CustomFormLabel>
            <Select fullWidth size="small" value={itemCatId} onChange={(e) => setItemCatId(e.target.value)}>
              {categories.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.title}
                </MenuItem>
              ))}
            </Select>
            <CustomFormLabel>Question</CustomFormLabel>
            <CustomTextField fullWidth required value={question} onChange={(e) => setQuestion(e.target.value)} />
            <CustomFormLabel>Answer</CustomFormLabel>
            <CustomTextField fullWidth required multiline rows={4} value={answer} onChange={(e) => setAnswer(e.target.value)} />
            <Grid container spacing={2} mt={0.5}>
              <Grid size={{ xs: 6 }}>
                <CustomFormLabel>Display Order</CustomFormLabel>
                <CustomTextField fullWidth type="number" value={itemOrder} onChange={(e) => setItemOrder(Number(e.target.value))} />
              </Grid>
              <Grid size={{ xs: 6 }} display="flex" alignItems="flex-end">
                <FormControlLabel
                  control={<Switch checked={itemPublished} onChange={(e) => setItemPublished(e.target.checked)} />}
                  label="Published"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setItemDialog(false)} color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" disabled={saving}>
              Save Question
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Delete FAQ Entry?"
        description={`Delete "${deleteTarget?.label || ''}" permanently?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
      <AdminFeedbackSnackbar feedback={feedback} onClose={() => setFeedback((f) => ({ ...f, open: false }))} />
    </PageContainer>
  );
}
