import React from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export default function AdminPageSkeleton() {
  return (
    <Box sx={{ py: 1 }}>
      <Stack spacing={2.5}>
        <Skeleton variant="rounded" height={44} width="32%" />
        <Skeleton variant="rounded" height={140} />
        <Skeleton variant="rounded" height={280} />
      </Stack>
    </Box>
  );
}
