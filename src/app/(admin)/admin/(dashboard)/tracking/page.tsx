import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import TrackingClient from '@/components/admin/modules/TrackingClient';
import { requireAdminPage } from '@/lib/supabase/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { parseTrackingSettings } from '@/lib/tracking/config';

async function AdminTrackingContent() {
  const [admin, supabase] = await Promise.all([requireAdminPage(), createServerSupabaseClient()]);
  const { data } = await supabase
    .from('site_sections')
    .select('content')
    .eq('section_key', 'tracking_settings')
    .maybeSingle();

  const initial = parseTrackingSettings(data?.content);

  return (
    <TrackingClient
      initial={initial}
      canEdit={admin.role === 'super_admin'}
      adminRole={admin.role}
      isProduction={process.env.NODE_ENV === 'production'}
    />
  );
}

export default function AdminTrackingPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminTrackingContent />
    </Suspense>
  );
}
