import React, { Suspense } from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import DashboardShell from '@/components/admin/modernize/layout/DashboardShell';
import { requireAdminPage } from '@/lib/supabase/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { signOutAdmin } from '../actions/auth';

async function AuthenticatedDashboardLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdminPage();
  const supabase = await createServerSupabaseClient();
  const { count } = await supabase
    .from('consultation_inquiries')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'new');

  return (
    <DashboardShell admin={admin} newInquiriesCount={count ?? 0} signOutAction={signOutAdmin}>
      {children}
    </DashboardShell>
  );
}

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CircularProgress color="primary" />
        </Box>
      }>
      <AuthenticatedDashboardLayout>{children}</AuthenticatedDashboardLayout>
    </Suspense>
  );
}
