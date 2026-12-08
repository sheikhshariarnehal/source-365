'use client';

import React, { useContext } from 'react';
import { useTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import { CustomizerContext } from '../context/customizerContext';

export default function ParentCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { isCardShadow } = useContext(CustomizerContext);
  const theme = useTheme();

  return (
    <Card
      sx={{ padding: 0, border: !isCardShadow ? `1px solid ${theme.palette.divider}` : 'none' }}
      elevation={isCardShadow ? 9 : 0}
      variant={!isCardShadow ? 'outlined' : undefined}>
      <CardHeader title={title} action={action} />
      <Divider />
      <CardContent>{children}</CardContent>
    </Card>
  );
}
