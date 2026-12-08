'use client';

import React, { useContext } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { IconDots, IconPower } from '@tabler/icons-react';
import type { AdminProfile } from '@/lib/supabase/auth';
import { modernizeConfig } from '../context/config';
import { CustomizerContext } from '../context/customizerContext';
import AdminLogo from '../shared/Logo';
import Scrollbar from '../shared/Scrollbar';
import { AdminMenuItems } from './MenuItems';

interface SidebarProps {
  admin: AdminProfile;
  newInquiriesCount: number;
  onSignOut: () => void;
}

export default function AdminSidebar({ admin, newInquiriesCount, onSignOut }: SidebarProps) {
  const theme = useTheme();
  const pathname = usePathname();
  const lgDown = useMediaQuery(theme.breakpoints.down('lg'));
  const { isCollapse, isSidebarHover, setIsSidebarHover, isMobileSidebar, setIsMobileSidebar, isBorderRadius } =
    useContext(CustomizerContext);

  const miniSidebar = !lgDown && isCollapse === 'mini-sidebar' && !isSidebarHover;
  const toggleWidth = miniSidebar ? modernizeConfig.miniSidebarWidth : modernizeConfig.sidebarWidth;

  const navItemSx = {
    whiteSpace: 'nowrap',
    marginBottom: '2px',
    padding: '8px 10px',
    borderRadius: `${isBorderRadius}px`,
    color: theme.palette.text.secondary,
    '&:hover': {
      backgroundColor: theme.palette.primary.light,
      color: theme.palette.primary.main,
    },
    '&.Mui-selected': {
      color: '#ffffff',
      backgroundColor: theme.palette.primary.main,
      '&:hover': {
        backgroundColor: theme.palette.primary.main,
        color: '#ffffff',
      },
    },
  };

  const isSelected = (href?: string) => {
    if (!href) {
      return false;
    }
    if (href === '/admin') {
      return pathname === '/admin';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const renderNavContent = () => (
    <Box sx={{ px: 3 }}>
      <List sx={{ pt: 0 }}>
        {AdminMenuItems.map((item) => {
          if (item.subheader) {
            return (
              <ListSubheader
                key={item.id}
                disableSticky
                sx={{
                  ...theme.typography.overline,
                  fontWeight: 700,
                  marginTop: theme.spacing(2.5),
                  marginBottom: 0,
                  color: theme.palette.text.primary,
                  lineHeight: '26px',
                  padding: '3px 12px',
                  marginLeft: miniSidebar ? 0 : '-10px',
                  backgroundColor: 'transparent',
                }}>
                {miniSidebar ? <IconDots size={14} /> : item.subheader}
              </ListSubheader>
            );
          }

          const IconComponent = item.icon;
          const selected = isSelected(item.href);

          return (
            <List key={item.id} component="li" disablePadding>
              <Link href={item.href || '/admin'} onClick={() => lgDown && setIsMobileSidebar(false)}>
                <ListItemButton selected={selected} sx={navItemSx}>
                  <ListItemIcon
                    sx={{
                      minWidth: '36px',
                      p: '3px 0',
                      color: 'inherit',
                    }}>
                    {IconComponent ? <IconComponent stroke={1.5} size="1.3rem" /> : null}
                  </ListItemIcon>
                  <ListItemText>{miniSidebar ? '' : item.title}</ListItemText>
                  {!miniSidebar && item.chipKey === 'newInquiries' && newInquiriesCount > 0 ? (
                    <Chip
                      color={selected ? 'default' : 'primary'}
                      size="small"
                      label={newInquiriesCount}
                      sx={selected ? { bgcolor: 'rgba(255,255,255,0.22)', color: '#fff' } : undefined}
                    />
                  ) : null}
                </ListItemButton>
              </Link>
            </List>
          );
        })}
      </List>
    </Box>
  );

  const renderProfileCard = () =>
    !miniSidebar ? (
      <Box
        display="flex"
        alignItems="center"
        gap={1.5}
        sx={{ m: 3, p: 2, bgcolor: 'primary.light', borderRadius: `${isBorderRadius}px` }}>
        <Avatar
          alt={admin.full_name}
          src={admin.avatar_url || '/images/ns-avatar-1.png'}
          sx={{ height: 40, width: 40 }}
        />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6" noWrap>
            {admin.full_name}
          </Typography>
          <Typography variant="caption" color="textSecondary" noWrap display="block">
            {admin.role === 'super_admin' ? 'Super Admin' : admin.role}
          </Typography>
        </Box>
        <Box sx={{ ml: 'auto' }}>
          <Tooltip title="Sign Out" placement="top">
            <IconButton color="primary" onClick={onSignOut} aria-label="Sign out" size="small">
              <IconPower size={20} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    ) : null;

  if (lgDown) {
    return (
      <Drawer
        anchor="left"
        open={isMobileSidebar}
        onClose={() => setIsMobileSidebar(false)}
        variant="temporary"
        slotProps={{
          paper: {
            sx: {
              width: modernizeConfig.sidebarWidth,
              border: '0 !important',
              boxShadow: theme.shadows[8],
            },
          },
        }}>
        <Box px={2}>
          <AdminLogo />
        </Box>
        <Scrollbar sx={{ height: 'calc(100% - 170px)' }}>{renderNavContent()}</Scrollbar>
        {renderProfileCard()}
      </Drawer>
    );
  }

  return (
    <Box
      sx={{
        zIndex: 100,
        width: toggleWidth,
        flexShrink: 0,
        ...(isCollapse === 'mini-sidebar' && {
          position: 'absolute',
        }),
      }}>
      <Drawer
        anchor="left"
        open
        onMouseEnter={() => isCollapse === 'mini-sidebar' && setIsSidebarHover(true)}
        onMouseLeave={() => setIsSidebarHover(false)}
        variant="permanent"
        slotProps={{
          paper: {
            sx: {
              transition: theme.transitions.create('width', {
                duration: theme.transitions.duration.shortest,
              }),
              width: toggleWidth,
              boxSizing: 'border-box',
            },
          },
        }}>
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Box px={3}>
            <AdminLogo />
          </Box>
          <Scrollbar sx={{ height: 'calc(100% - 190px)' }}>{renderNavContent()}</Scrollbar>
          <Box sx={{ mt: 'auto' }}>{renderProfileCard()}</Box>
        </Box>
      </Drawer>
    </Box>
  );
}
