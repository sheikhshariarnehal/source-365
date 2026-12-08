'use client';

import React, { useContext } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { styled, useTheme } from '@mui/material/styles';
import type { AdminProfile } from '@/lib/supabase/auth';
import { modernizeConfig } from '../context/config';
import { CustomizerContext } from '../context/customizerContext';
import AdminHeader from './Header';
import AdminSidebar from './Sidebar';

const MainWrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  minHeight: '100vh',
  width: '100%',
  backgroundColor: theme.palette.background.default,
}));

const PageWrapper = styled('div')(() => ({
  display: 'flex',
  flexGrow: 1,
  paddingBottom: '60px',
  flexDirection: 'column',
  zIndex: 1,
  width: '100%',
  minWidth: 0,
  backgroundColor: 'transparent',
}));

interface DashboardShellProps {
  admin: AdminProfile;
  newInquiriesCount: number;
  signOutAction: () => Promise<void>;
  children: React.ReactNode;
}

export default function DashboardShell({
  admin,
  newInquiriesCount,
  signOutAction,
  children,
}: DashboardShellProps) {
  const theme = useTheme();
  const { isCollapse, isLayout } = useContext(CustomizerContext);

  const handleSignOut = async () => {
    await signOutAction();
  };

  return (
    <MainWrapper>
      <AdminSidebar admin={admin} newInquiriesCount={newInquiriesCount} onSignOut={handleSignOut} />
      <PageWrapper
        className="page-wrapper"
        sx={{
          ...(isCollapse === 'mini-sidebar' && {
            [theme.breakpoints.up('lg')]: {
              ml: `${modernizeConfig.miniSidebarWidth}px`,
            },
          }),
        }}>
        <AdminHeader admin={admin} onSignOut={handleSignOut} />
        <Container
          sx={{
            maxWidth: isLayout === 'boxed' ? 'lg' : '100% !important',
            pt: 3,
          }}>
          <Box sx={{ minHeight: 'calc(100vh - 170px)' }}>{children}</Box>
        </Container>
      </PageWrapper>
    </MainWrapper>
  );
}
