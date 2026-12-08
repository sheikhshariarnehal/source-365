import React from 'react';
import AdminProviders from '@/components/admin/modernize/AdminProviders';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Source 365 Admin — CMS & Growth Cockpit',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <AdminProviders>{children}</AdminProviders>;
}
