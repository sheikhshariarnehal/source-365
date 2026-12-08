'use client';

import React, { createContext, useEffect, useState } from 'react';
import { modernizeConfig } from './config';

export interface CustomizerContextState {
  activeDir: 'ltr' | 'rtl';
  setActiveDir: (dir: 'ltr' | 'rtl') => void;
  activeMode: 'light' | 'dark';
  setActiveMode: (mode: 'light' | 'dark') => void;
  activeTheme: string;
  setActiveTheme: (theme: string) => void;
  activeLayout: 'vertical' | 'horizontal';
  setActiveLayout: (layout: 'vertical' | 'horizontal') => void;
  isCardShadow: boolean;
  setIsCardShadow: (shadow: boolean) => void;
  isLayout: 'full' | 'boxed';
  setIsLayout: (layout: 'full' | 'boxed') => void;
  isBorderRadius: number;
  setIsBorderRadius: (radius: number) => void;
  isCollapse: 'full-sidebar' | 'mini-sidebar';
  setIsCollapse: (collapse: 'full-sidebar' | 'mini-sidebar') => void;
  isSidebarHover: boolean;
  setIsSidebarHover: (isHover: boolean) => void;
  isMobileSidebar: boolean;
  setIsMobileSidebar: (isMobileSidebar: boolean) => void;
}

export const CustomizerContext = createContext<CustomizerContextState>({
  ...modernizeConfig,
  setActiveDir: () => {},
  setActiveMode: () => {},
  setActiveTheme: () => {},
  setActiveLayout: () => {},
  setIsCardShadow: () => {},
  setIsLayout: () => {},
  setIsBorderRadius: () => {},
  setIsCollapse: () => {},
  setIsSidebarHover: () => {},
  setIsMobileSidebar: () => {},
});

export const CustomizerContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeDir, setActiveDir] = useState<'ltr' | 'rtl'>(modernizeConfig.activeDir);
  const [activeMode, setActiveMode] = useState<'light' | 'dark'>(modernizeConfig.activeMode);
  const [activeTheme, setActiveTheme] = useState<string>(modernizeConfig.activeTheme);
  const [activeLayout, setActiveLayout] = useState<'vertical' | 'horizontal'>(modernizeConfig.activeLayout);
  const [isCardShadow, setIsCardShadow] = useState<boolean>(modernizeConfig.isCardShadow);
  const [isLayout, setIsLayout] = useState<'full' | 'boxed'>(modernizeConfig.isLayout);
  const [isBorderRadius, setIsBorderRadius] = useState<number>(modernizeConfig.isBorderRadius);
  const [isCollapse, setIsCollapse] = useState<'full-sidebar' | 'mini-sidebar'>(modernizeConfig.isCollapse);
  const [isSidebarHover, setIsSidebarHover] = useState<boolean>(false);
  const [isMobileSidebar, setIsMobileSidebar] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('class', activeMode);
    document.documentElement.setAttribute('dir', activeDir);
    document.documentElement.setAttribute('data-color-theme', activeTheme);
    document.documentElement.setAttribute('data-layout', activeLayout);
    document.documentElement.setAttribute('data-boxed-layout', isLayout);
    document.documentElement.setAttribute('data-sidebar-type', isCollapse);
  }, [activeMode, activeDir, activeTheme, activeLayout, isLayout, isCollapse]);

  return (
    <CustomizerContext.Provider
      value={{
        activeDir,
        setActiveDir,
        activeMode,
        setActiveMode,
        activeTheme,
        setActiveTheme,
        activeLayout,
        setActiveLayout,
        isCardShadow,
        setIsCardShadow,
        isLayout,
        setIsLayout,
        isBorderRadius,
        setIsBorderRadius,
        isCollapse,
        setIsCollapse,
        isSidebarHover,
        setIsSidebarHover,
        isMobileSidebar,
        setIsMobileSidebar,
      }}>
      {children}
    </CustomizerContext.Provider>
  );
};
