'use client';

import React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';

const SimpleBarStyle = styled(SimpleBar)(() => ({
  maxHeight: '100%',
}));

export default function Scrollbar({
  children,
  sx,
}: {
  children: React.ReactNode;
  sx?: Record<string, unknown>;
}) {
  return (
    <Box sx={{ overflowX: 'hidden', ...sx }}>
      <SimpleBarStyle clickOnTrack={false}>{children}</SimpleBarStyle>
    </Box>
  );
}
