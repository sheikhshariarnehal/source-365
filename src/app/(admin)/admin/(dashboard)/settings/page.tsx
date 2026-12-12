import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import SettingsClient from '@/components/admin/modules/SettingsClient';
import type { SiteSettingsContent } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

const FALLBACK_SETTINGS: SiteSettingsContent = {
  office_address: 'Ashulia School & College Market, Ashulia, Savar, Dhaka, Bangladesh',
  email: 'contact@source365.org',
  phones_display: '01931-623820 / 01408-185323',
  primary_phone_href: 'tel:01931623820',
  whatsapp_number: '8801931623820',
  whatsapp_message: 'Hello Source 365, I would like to consult about your services',
  social_links: {},
};

async function AdminSettingsContent() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('site_sections')
    .select('content')
    .eq('section_key', 'site_settings')
    .maybeSingle();

  return <SettingsClient initial={(data?.content as SiteSettingsContent) ?? FALLBACK_SETTINGS} />;
}

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminSettingsContent />
    </Suspense>
  );
}
