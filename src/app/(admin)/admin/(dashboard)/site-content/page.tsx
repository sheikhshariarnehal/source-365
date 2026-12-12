import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import SiteContentClient from '@/components/admin/modules/SiteContentClient';
import type {
  AboutMissionContent,
  AboutSuccessContent,
  AboutVisionContent,
  AboutWhyChooseContent,
  CustomPageSummary,
  HomeOverviewContent,
  PartnerLogoRecord,
  WhyUsMediaContent,
} from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminSiteContentLoader() {
  const supabase = await createServerSupabaseClient();
  const [{ data: logos }, { data: sections }, { data: customPages }] = await Promise.all([
    supabase.from('partner_logos').select('*').order('display_order', { ascending: true }),
    supabase.from('site_sections').select('section_key, content'),
    supabase
      .from('custom_pages')
      .select('id, title, slug, meta_title, meta_description, no_index, is_published, created_at, updated_at')
      .order('updated_at', { ascending: false }),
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
      customPages={(customPages as CustomPageSummary[]) ?? []}
    />
  );
}

export default function AdminSiteContentPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminSiteContentLoader />
    </Suspense>
  );
}
