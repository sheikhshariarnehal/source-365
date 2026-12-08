'use client';

import { createTheme } from '@mui/material/styles';
import { useContext, useEffect } from 'react';
import { CustomizerContext } from '../context/customizerContext';
import { baseDarkTheme, baselightTheme, DarkThemeColors, LightThemeColors } from './Colors';
import { getModernizeComponents } from './Components';
import { shadows, typography } from './TypographyAndShadows';

function deepMerge<T extends Record<string, unknown>>(target: T, ...sources: Array<Record<string, unknown> | undefined>): T {
  const result: Record<string, unknown> = { ...target };
  for (const src of sources) {
    if (!src) {
      continue;
    }
    for (const [k, v] of Object.entries(src)) {
      if (v && typeof v === 'object' && !Array.isArray(v) && result[k] && typeof result[k] === 'object') {
        result[k] = deepMerge(result[k] as Record<string, unknown>, v as Record<string, unknown>);
      } else if (v !== undefined) {
        result[k] = v;
      }
    }
  }
  return result as T;
}

export const useModernizeTheme = () => {
  const { activeDir, activeMode, activeTheme, isBorderRadius } = useContext(CustomizerContext);

  const defaultTheme = activeMode === 'dark' ? baseDarkTheme : baselightTheme;
  const themeSelect =
    activeMode === 'dark'
      ? DarkThemeColors.find((t) => t.name === activeTheme)
      : LightThemeColors.find((t) => t.name === activeTheme);

  const merged = deepMerge(
    {
      palette: { mode: activeMode },
      shape: { borderRadius: isBorderRadius },
      shadows,
      typography,
    },
    defaultTheme as unknown as Record<string, unknown>,
    themeSelect as unknown as Record<string, unknown> | undefined,
    { direction: activeDir },
  );

  const theme = createTheme(merged as Parameters<typeof createTheme>[0]);
  theme.components = getModernizeComponents(theme) as typeof theme.components;

  useEffect(() => {
    document.dir = activeDir;
  }, [activeDir]);

  return theme;
};
