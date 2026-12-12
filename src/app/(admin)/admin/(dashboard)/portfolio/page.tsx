import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import PortfolioClient from '@/components/admin/modules/PortfolioClient';
import type { PortfolioProjectRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminPortfolioContent() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('portfolio_projects')
    .select('*')
    .order('display_order', { ascending: true });

  return <PortfolioClient initialProjects={(data as PortfolioProjectRow[]) ?? []} />;
}

export default function AdminPortfolioPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminPortfolioContent />
    </Suspense>
  );
}
