'use client';

import React from 'react';
import { styled } from '@mui/material/styles';
import Typography, { TypographyProps } from '@mui/material/Typography';
import TextField, { TextFieldProps } from '@mui/material/TextField';

export const CustomFormLabel = styled((props: TypographyProps<'label'>) => (
  <Typography variant="subtitle1" fontWeight={600} {...props} component="label" />
))(() => ({
  marginBottom: '6px',
  marginTop: '16px',
  display: 'block',
}));

export const CustomTextField = styled((props: TextFieldProps) => <TextField {...props} />)(({ theme }) => ({
  '& .MuiOutlinedInput-input::-webkit-input-placeholder': {
    color: theme.palette.text.secondary,
    opacity: 0.8,
  },
  '& .MuiOutlinedInput-input.Mui-disabled::-webkit-input-placeholder': {
    color: theme.palette.text.secondary,
    opacity: 1,
  },
}));
