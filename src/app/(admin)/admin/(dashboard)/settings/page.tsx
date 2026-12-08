import React from 'react';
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

export default async function AdminSettingsPage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('site_sections')
    .select('content')
    .eq('section_key', 'site_settings')
    .maybeSingle();

  return <SettingsClient initial={(data?.content as SiteSettingsContent) ?? FALLBACK_SETTINGS} />;
}
