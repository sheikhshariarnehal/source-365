'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { IconArrowDown, IconArrowUp, IconPlus, IconTrash } from '@tabler/icons-react';
import { saveHomeProcessSection } from '@/app/(admin)/admin/actions/home-sections';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import type { HomeProcessContent, HomeProcessStepItem } from '@/lib/data/types';
import { LucideIconPicker } from './IconPickerField';

interface ProcessTabProps {
  initialData: HomeProcessContent;
  onFeedback: (message: string, severity?: 'success' | 'error') => void;
  onSaved: () => void;
}

export default function ProcessTab({ initialData, onFeedback, onSaved }: ProcessTabProps) {
  const [data, setData] = useState<HomeProcessContent>(initialData);
  const [saving, setSaving] = useState(false);

  const updateStep = (idx: number, patch: Partial<HomeProcessStepItem>) => {
    const next = [...data.steps];
    next[idx] = { ...next[idx], ...patch };
    setData({ ...data, steps: next });
  };

  const moveStep = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.steps.length) {return;}
    const next = [...data.steps];
    [next[idx], next[target]] = [next[target], next[idx]];
    setData({ ...data, steps: next });
  };

  const addStep = () => {
    if (data.steps.length >= 8) {return;}
    const nextNum = String(data.steps.length + 1).padStart(2, '0');
    setData({
      ...data,
      steps: [
        ...data.steps,
        {
          id: `step-${Date.now()}`,
          step_number: nextNum,
          title: 'New Step',
          description: 'Describe what happens during this phase.',
          deliverable: 'Phase deliverable',
          handoff: 'Unlocks next phase',
          icon: 'zap',
        },
      ],
    });
  };

  const removeStep = (idx: number) => {
    if (data.steps.length <= 1) {return;}
    setData({ ...data, steps: data.steps.filter((_, i) => i !== idx) });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveHomeProcessSection(data);
      onFeedback('Growth Process section updated and cache refreshed.');
      onSaved();
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save Growth Process section.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Box>
        <CustomFormLabel sx={{ mt: 0 }}>Section Heading</CustomFormLabel>
        <CustomTextField
          fullWidth
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
        />
      </Box>

      <Divider />

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Process Steps ({data.steps.length}/8)</Typography>
        <Button
          variant="outlined"
          size="small"
          disabled={data.steps.length >= 8}
          startIcon={<IconPlus size={16} />}
          onClick={addStep}>
          Add Step
        </Button>
      </Stack>

      <Stack spacing={2}>
        {data.steps.map((step, idx) => (
          <Box
            key={step.id}
            sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="subtitle2" fontWeight={600}>
                {step.step_number} — {step.title || 'Untitled Step'}
              </Typography>
              <Stack direction="row" spacing={0.5}>
                <IconButton size="small" disabled={idx === 0} onClick={() => moveStep(idx, -1)}>
                  <IconArrowUp size={16} />
                </IconButton>
                <IconButton
                  size="small"
                  disabled={idx === data.steps.length - 1}
                  onClick={() => moveStep(idx, 1)}>
                  <IconArrowDown size={16} />
                </IconButton>
                <IconButton
                  size="small"
                  color="error"
                  disabled={data.steps.length <= 1}
                  onClick={() => removeStep(idx)}>
                  <IconTrash size={16} />
                </IconButton>
              </Stack>
            </Stack>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 3, md: 2 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Step #</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={step.step_number}
                  onChange={(e) => updateStep(idx, { step_number: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 9, md: 5 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Title</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={step.title}
                  onChange={(e) => updateStep(idx, { title: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 5 }}>
                <LucideIconPicker
                  value={step.icon}
                  onChange={(nextIcon) => updateStep(idx, { icon: nextIcon })}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Description</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  multiline
                  rows={2}
                  value={step.description}
                  onChange={(e) => updateStep(idx, { description: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Deliverable Footer Label</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={step.deliverable}
                  onChange={(e) => updateStep(idx, { deliverable: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <CustomFormLabel sx={{ mt: 0 }}>Phase Handoff / Readout Label</CustomFormLabel>
                <CustomTextField
                  fullWidth
                  size="small"
                  value={step.handoff}
                  onChange={(e) => updateStep(idx, { handoff: e.target.value })}
                />
              </Grid>
            </Grid>
          </Box>
        ))}
      </Stack>

      <Box>
        <Button variant="contained" color="primary" disabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save Growth Process'}
        </Button>
      </Box>
    </Stack>
  );
}
