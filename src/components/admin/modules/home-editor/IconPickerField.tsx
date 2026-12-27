'use client';

import React from 'react';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import {
  CUSTOM_SVG_OPTIONS,
  LUCIDE_ICON_OPTIONS,
  NS_SHAPE_OPTIONS,
  renderServiceIcon,
  getLucideIcon,
} from '@/lib/home/icon-registry';

interface ServiceIconPickerProps {
  iconType: 'shape' | 'svg' | 'lucide';
  icon: string;
  onChangeType: (nextType: 'shape' | 'svg' | 'lucide') => void;
  onChangeIcon: (nextIcon: string) => void;
  allowSvg?: boolean;
}

export function ServiceIconPicker({
  iconType,
  icon,
  onChangeType,
  onChangeIcon,
  allowSvg = true,
}: ServiceIconPickerProps) {
  const handleTypeChange = (nextType: 'shape' | 'svg' | 'lucide') => {
    onChangeType(nextType);
    if (nextType === 'shape') {
      onChangeIcon(NS_SHAPE_OPTIONS[0]);
    } else if (nextType === 'svg') {
      onChangeIcon(CUSTOM_SVG_OPTIONS[0].value);
    } else {
      onChangeIcon(LUCIDE_ICON_OPTIONS[0].value);
    }
  };

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'flex-end' }}>
      <Box sx={{ minWidth: 130 }}>
        <CustomFormLabel sx={{ mt: 0 }}>Icon Set</CustomFormLabel>
        <CustomTextField
          select
          fullWidth
          size="small"
          value={iconType}
          onChange={(e) => handleTypeChange(e.target.value as 'shape' | 'svg' | 'lucide')}>
          <MenuItem value="shape">Agency Shape</MenuItem>
          {allowSvg && <MenuItem value="svg">Custom SVG</MenuItem>}
          <MenuItem value="lucide">Lucide Icon</MenuItem>
        </CustomTextField>
      </Box>

      <Box sx={{ flex: 1, minWidth: 180 }}>
        <CustomFormLabel sx={{ mt: 0 }}>Icon</CustomFormLabel>
        <CustomTextField
          select
          fullWidth
          size="small"
          value={icon}
          onChange={(e) => onChangeIcon(e.target.value)}>
          {iconType === 'shape' &&
            NS_SHAPE_OPTIONS.map((name) => (
              <MenuItem key={name} value={name}>
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <span className={name} style={{ fontSize: 18 }} aria-hidden="true" />
                  <Typography variant="body2">{name}</Typography>
                </Stack>
              </MenuItem>
            ))}
          {iconType === 'svg' &&
            CUSTOM_SVG_OPTIONS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          {iconType === 'lucide' &&
            LUCIDE_ICON_OPTIONS.map((opt) => {
              const Icon = getLucideIcon(opt.value);
              return (
                <MenuItem key={opt.value} value={opt.value}>
                  <Stack direction="row" spacing={1.25} alignItems="center">
                    <Icon size={16} />
                    <Typography variant="body2">{opt.label}</Typography>
                  </Stack>
                </MenuItem>
              );
            })}
        </CustomTextField>
      </Box>

      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.default',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
        title="Live icon preview">
        {renderServiceIcon(iconType, icon, 26)}
      </Box>
    </Stack>
  );
}

interface LucideIconPickerProps {
  value: string;
  onChange: (nextValue: string) => void;
}

export function LucideIconPicker({ value, onChange }: LucideIconPickerProps) {
  const ActiveIcon = getLucideIcon(value);
  return (
    <Stack direction="row" spacing={1.5} alignItems="flex-end">
      <Box sx={{ flex: 1 }}>
        <CustomFormLabel sx={{ mt: 0 }}>Icon</CustomFormLabel>
        <CustomTextField
          select
          fullWidth
          size="small"
          value={value}
          onChange={(e) => onChange(e.target.value)}>
          {LUCIDE_ICON_OPTIONS.map((opt) => {
            const Icon = getLucideIcon(opt.value);
            return (
              <MenuItem key={opt.value} value={opt.value}>
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <Icon size={16} />
                  <Typography variant="body2">{opt.label}</Typography>
                </Stack>
              </MenuItem>
            );
          })}
        </CustomTextField>
      </Box>
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.default',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
        <ActiveIcon size={18} />
      </Box>
    </Stack>
  );
}
