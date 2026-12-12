import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import InquiriesClient from '@/components/admin/modules/InquiriesClient';
import type { ConsultationInquiryRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminInquiriesContent() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('consultation_inquiries')
    .select('*')
    .order('created_at', { ascending: false });

  return <InquiriesClient initialRows={(data as ConsultationInquiryRow[]) ?? []} />;
}

export default function AdminInquiriesPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminInquiriesContent />
    </Suspense>
  );
}
