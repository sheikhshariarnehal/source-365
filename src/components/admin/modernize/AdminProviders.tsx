'use client';

import React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import NextTopLoader from 'nextjs-toploader';
import { CustomizerContextProvider } from './context/customizerContext';
import { useModernizeTheme } from './theme/Theme';

const ResolvedTopLoader =
  typeof NextTopLoader === 'function'
    ? NextTopLoader
    : ((NextTopLoader as unknown as { default?: typeof NextTopLoader })?.default ?? null);

function ThemedRoot({ children }: { children: React.ReactNode }) {
  const theme = useModernizeTheme();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export default function AdminProviders({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      {ResolvedTopLoader ? <ResolvedTopLoader color="#E11D48" showSpinner={false} /> : null}
      <CustomizerContextProvider>
        <ThemedRoot>{children}</ThemedRoot>
      </CustomizerContextProvider>
    </AppRouterCacheProvider>
  );
}
