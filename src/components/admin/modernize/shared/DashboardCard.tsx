'use client';

import React, { useContext } from 'react';
import { useTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { CustomizerContext } from '../context/customizerContext';

interface DashboardCardProps {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export default function DashboardCard({ title, subtitle, action, footer, children }: DashboardCardProps) {
  const { isCardShadow } = useContext(CustomizerContext);
  const theme = useTheme();

  return (
    <Card
      sx={{ padding: 0, border: !isCardShadow ? `1px solid ${theme.palette.divider}` : 'none' }}
      elevation={isCardShadow ? 9 : 0}
      variant={!isCardShadow ? 'outlined' : undefined}>
      <CardContent sx={{ p: '28px' }}>
        {title ? (
          <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center" mb={3}>
            <Box>
              <Typography variant="h5">{title}</Typography>
              {subtitle ? (
                <Typography variant="subtitle2" color="textSecondary" mt={0.5}>
                  {subtitle}
                </Typography>
              ) : null}
            </Box>
            {action}
          </Stack>
        ) : null}
        {children}
      </CardContent>
      {footer}
    </Card>
  );
}
