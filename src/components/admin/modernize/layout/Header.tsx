'use client';

import React, { useContext, useState } from 'react';
import Link from 'next/link';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { styled, useTheme } from '@mui/material/styles';
import { IconExternalLink, IconMail, IconMenu2, IconMoon, IconSun } from '@tabler/icons-react';
import type { AdminProfile } from '@/lib/supabase/auth';
import { modernizeConfig } from '../context/config';
import { CustomizerContext } from '../context/customizerContext';

interface HeaderProps {
  admin: AdminProfile;
  onSignOut: () => void;
}

const AppBarStyled = styled(AppBar)(({ theme }) => ({
  boxShadow: 'none',
  background: theme.palette.background.paper,
  justifyContent: 'center',
  backdropFilter: 'blur(4px)',
  borderBottom: `1px solid ${theme.palette.divider}`,
  [theme.breakpoints.up('lg')]: {
    minHeight: modernizeConfig.topbarHeight,
  },
}));

const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
  width: '100%',
  color: theme.palette.text.secondary,
}));

export default function AdminHeader({ admin, onSignOut }: HeaderProps) {
  const theme = useTheme();
  const lgUp = useMediaQuery(theme.breakpoints.up('lg'));
  const { activeMode, setActiveMode, isCollapse, setIsCollapse, isMobileSidebar, setIsMobileSidebar } =
    useContext(CustomizerContext);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <AppBarStyled position="sticky" color="default">
      <ToolbarStyled>
        <IconButton
          color="inherit"
          aria-label="Toggle navigation menu"
          onClick={() => {
            if (lgUp) {
              setIsCollapse(isCollapse === 'full-sidebar' ? 'mini-sidebar' : 'full-sidebar');
            } else {
              setIsMobileSidebar(!isMobileSidebar);
            }
          }}>
          <IconMenu2 size={20} />
        </IconButton>

        <Button
          component={Link}
          href="/"
          target="_blank"
          size="small"
          color="inherit"
          startIcon={<IconExternalLink size={16} />}
          sx={{ ml: 1.5, color: 'text.secondary' }}>
          View Live Site
        </Button>

        <Box flexGrow={1} />

        <Stack spacing={1} direction="row" alignItems="center">
          <Tooltip title={activeMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
            <IconButton
              size="large"
              color="inherit"
              aria-label="Toggle color mode"
              onClick={() => setActiveMode(activeMode === 'light' ? 'dark' : 'light')}>
              {activeMode === 'light' ? <IconMoon size={21} stroke={1.5} /> : <IconSun size={21} stroke={1.5} />}
            </IconButton>
          </Tooltip>

          <IconButton
            size="large"
            aria-label="Account menu"
            color="inherit"
            onClick={(e) => setAnchorEl(e.currentTarget)}>
            <Avatar src={admin.avatar_url || '/images/ns-avatar-1.png'} alt={admin.full_name} sx={{ width: 35, height: 35 }} />
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            slotProps={{ paper: { sx: { width: 310, p: 3 } } }}>
            <Typography variant="h5">Admin Profile</Typography>
            <Stack direction="row" py={2.5} spacing={2} alignItems="center">
              <Avatar src={admin.avatar_url || '/images/ns-avatar-1.png'} alt={admin.full_name} sx={{ width: 64, height: 64 }} />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle1" color="textPrimary" fontWeight={600} noWrap>
                  {admin.full_name}
                </Typography>
                <Typography variant="subtitle2" color="textSecondary">
                  {admin.role === 'super_admin' ? 'Super Admin' : admin.role}
                </Typography>
                <Typography
                  variant="body2"
                  color="textSecondary"
                  display="flex"
                  alignItems="center"
                  gap={0.75}
                  noWrap>
                  <IconMail width={14} height={14} />
                  {admin.email}
                </Typography>
              </Box>
            </Stack>
            <Divider sx={{ mb: 2 }} />
            <Button onClick={onSignOut} variant="outlined" color="primary" fullWidth>
              Sign Out
            </Button>
          </Menu>
        </Stack>
      </ToolbarStyled>
    </AppBarStyled>
  );
}
