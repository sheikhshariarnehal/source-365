import React from 'react';
import PortfolioClient from '@/components/admin/modules/PortfolioClient';
import type { PortfolioProjectRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function AdminPortfolioPage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('portfolio_projects')
    .select('*')
    .order('display_order', { ascending: true });

  return <PortfolioClient initialProjects={(data as PortfolioProjectRow[]) ?? []} />;
}
