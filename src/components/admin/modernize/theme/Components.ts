import { Theme } from '@mui/material/styles';

export const getModernizeComponents = (theme: Theme) => ({
  MuiCssBaseline: {
    styleOverrides: {
      '*': { boxSizing: 'border-box' },
      html: { height: '100%', width: '100%' },
      a: { textDecoration: 'none' },
      body: { height: '100%', margin: 0, padding: 0 },
      '.MuiBox-root': { borderRadius: theme.shape.borderRadius },
      '.MuiCardHeader-action': { alignSelf: 'center !important' },
      hr: { height: '1px', border: 0, borderTop: `1px solid ${theme.palette.divider}` },
    },
  },
  MuiPaper: {
    styleOverrides: { root: { backgroundImage: 'none' } },
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        '&:hover': {
          backgroundColor: theme.palette.primary.light,
          color: theme.palette.primary.main,
        },
      },
    },
  },
  MuiButton: {
    styleOverrides: {
      root: { textTransform: 'none' as const, boxShadow: 'none' },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: { width: '100%', padding: '15px', backgroundImage: 'none' },
    },
  },
  MuiCardContent: {
    styleOverrides: {
      root: { padding: '24px' },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: { borderBottom: `1px solid ${theme.palette.divider}` },
    },
  },
  MuiTableRow: {
    styleOverrides: {
      root: {
        '&:last-child td': { borderBottom: 0 },
      },
    },
  },
  MuiDivider: {
    styleOverrides: {
      root: { borderColor: theme.palette.divider },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: { fontWeight: 600, fontSize: '0.75rem' },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.mode === 'dark' ? theme.palette.grey[200] : theme.palette.grey[300],
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline, &:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.primary.main,
        },
      },
      input: { padding: '12px 14px' },
      inputSizeSmall: { padding: '8px 14px' },
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: { borderColor: `${theme.palette.divider}` },
    },
  },
  MuiDialogTitle: {
    styleOverrides: { root: { fontSize: '1.25rem', fontWeight: 600 } },
  },
});
