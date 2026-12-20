import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import PortfolioClient from '@/components/admin/modules/PortfolioClient';
import type { PortfolioIndustryRow, PortfolioProjectRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminPortfolioContent() {
  const supabase = await createServerSupabaseClient();
  const [{ data: projects }, { data: industries }] = await Promise.all([
    supabase
      .from('portfolio_projects')
      .select('*')
      .order('display_order', { ascending: true }),
    supabase
      .from('portfolio_industries')
      .select('id, name, slug, display_order')
      .order('display_order', { ascending: true }),
  ]);

  return (
    <PortfolioClient
      initialProjects={(projects as PortfolioProjectRow[]) ?? []}
      initialIndustries={(industries as PortfolioIndustryRow[]) ?? []}
    />
  );
}

export default function AdminPortfolioPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminPortfolioContent />
    </Suspense>
  );
}
