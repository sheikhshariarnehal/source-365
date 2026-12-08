'use client';

import React, { useContext } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CustomizerContext } from '../context/customizerContext';
import { modernizeConfig } from '../context/config';

export default function AdminLogo() {
  const { isCollapse, isSidebarHover, activeMode } = useContext(CustomizerContext);
  const mini = isCollapse === 'mini-sidebar' && !isSidebarHover;

  return (
    <Link
      href="/admin"
      style={{
        height: modernizeConfig.topbarHeight,
        width: mini ? '42px' : '180px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}>
      <Image
        src={activeMode === 'dark' ? '/images/logo/header-logo-dark.png' : '/logo.svg'}
        alt="Source 365 Admin"
        width={174}
        height={32}
        priority
        style={{ height: 'auto', width: mini ? '140px' : '165px', objectFit: 'contain' }}
      />
    </Link>
  );
}
