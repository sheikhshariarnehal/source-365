import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import TestimonialsClient from '@/components/admin/modules/TestimonialsClient';
import type { ClientReviewRow, PartnerStoryRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminTestimonialsContent() {
  const supabase = await createServerSupabaseClient();
  const [{ data: stories }, { data: reviews }] = await Promise.all([
    supabase.from('partner_stories').select('*').order('display_order', { ascending: true }),
    supabase.from('client_reviews').select('*').order('display_order', { ascending: true }),
  ]);

  return (
    <TestimonialsClient
      stories={(stories as PartnerStoryRow[]) ?? []}
      reviews={(reviews as ClientReviewRow[]) ?? []}
    />
  );
}

export default function AdminTestimonialsPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminTestimonialsContent />
    </Suspense>
  );
}
