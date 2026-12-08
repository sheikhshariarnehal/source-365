import React from 'react';
import SiteContentClient from '@/components/admin/modules/SiteContentClient';
import type {
  AboutMissionContent,
  AboutSuccessContent,
  AboutVisionContent,
  AboutWhyChooseContent,
  HomeOverviewContent,
  PartnerLogoRecord,
  WhyUsMediaContent,
} from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function AdminSiteContentPage() {
  const supabase = await createServerSupabaseClient();
  const [{ data: logos }, { data: sections }] = await Promise.all([
    supabase.from('partner_logos').select('*').order('display_order', { ascending: true }),
    supabase.from('site_sections').select('section_key, content'),
  ]);

  const byKey = new Map<string, unknown>();
  for (const row of sections || []) {
    byKey.set(row.section_key, row.content);
  }

  return (
    <SiteContentClient
      logos={(logos as PartnerLogoRecord[]) ?? []}
      homeOverview={byKey.get('home_overview') as HomeOverviewContent}
      whyUsMedia={byKey.get('home_why_us_media') as WhyUsMediaContent}
      aboutVision={byKey.get('about_vision') as AboutVisionContent}
      aboutMission={byKey.get('about_mission') as AboutMissionContent}
      aboutSuccess={byKey.get('about_success') as AboutSuccessContent}
      aboutWhyChoose={byKey.get('about_why_choose') as AboutWhyChooseContent}
    />
  );
}
