import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import FaqsClient from '@/components/admin/modules/FaqsClient';
import type { FaqCategoryRow, FaqItemRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminFaqsContent() {
  const supabase = await createServerSupabaseClient();
  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase.from('faq_categories').select('*').order('display_order', { ascending: true }),
    supabase.from('faq_items').select('*').order('display_order', { ascending: true }),
  ]);

  return (
    <FaqsClient
      categories={(categories as FaqCategoryRow[]) ?? []}
      items={(items as FaqItemRow[]) ?? []}
    />
  );
}

export default function AdminFaqsPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminFaqsContent />
    </Suspense>
  );
}
