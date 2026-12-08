import React from 'react';
import InquiriesClient from '@/components/admin/modules/InquiriesClient';
import type { ConsultationInquiryRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function AdminInquiriesPage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('consultation_inquiries')
    .select('*')
    .order('created_at', { ascending: false });

  return <InquiriesClient initialRows={(data as ConsultationInquiryRow[]) ?? []} />;
}
