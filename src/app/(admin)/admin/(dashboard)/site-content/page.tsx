import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import SiteContentClient from '@/components/admin/modules/SiteContentClient';
import type {
  AboutMissionContent,
  AboutSuccessContent,
  AboutVisionContent,
  AboutWhyChooseContent,
  BusinessCtaContent,
  BusinessFaqContent,
  BusinessHeroContent,
  BusinessResultsContent,
  BusinessTestimonialsContent,
  CustomPageSummary,
  HomeOverviewContent,
  PartnerLogoRecord,
  WhyUsMediaContent,
} from '@/lib/data/types';
import {
  DEFAULT_BUSINESS_CTA,
  DEFAULT_BUSINESS_FAQ,
  DEFAULT_BUSINESS_HERO,
  DEFAULT_BUSINESS_RESULTS,
  DEFAULT_BUSINESS_TESTIMONIALS,
} from '@/lib/business-scale-up/defaults';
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
      businessHero={(byKey.get('business_hero') as BusinessHeroContent) ?? DEFAULT_BUSINESS_HERO}
      businessResults={(byKey.get('business_results') as BusinessResultsContent) ?? DEFAULT_BUSINESS_RESULTS}
      businessTestimonials={(byKey.get('business_testimonials') as BusinessTestimonialsContent) ?? DEFAULT_BUSINESS_TESTIMONIALS}
      businessFaq={(byKey.get('business_faq') as BusinessFaqContent) ?? DEFAULT_BUSINESS_FAQ}
      businessCta={(byKey.get('business_cta') as BusinessCtaContent) ?? DEFAULT_BUSINESS_CTA}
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
