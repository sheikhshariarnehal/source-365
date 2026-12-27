import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import HomePageClient from '@/components/admin/modules/HomePageClient';
import {
  DEFAULT_HOME_AUDIT,
  DEFAULT_HOME_CTA,
  DEFAULT_HOME_HERO,
  DEFAULT_HOME_OVERVIEW,
  DEFAULT_HOME_PROCESS,
  DEFAULT_HOME_SERVICES,
  DEFAULT_HOME_WHY_US,
  DEFAULT_WHY_US_MEDIA,
} from '@/lib/home/defaults';
import type {
  HomeAuditContent,
  HomeCtaContent,
  HomeHeroContent,
  HomeOverviewContent,
  HomeProcessContent,
  HomeServicesContent,
  HomeWhyUsContent,
  WhyUsMediaContent,
} from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

const HOME_KEYS = [
  'home_hero',
  'home_services',
  'home_process',
  'home_overview',
  'home_why_us',
  'home_why_us_media',
  'home_audit',
  'home_cta',
] as const;

async function AdminHomeLoader() {
  const supabase = await createServerSupabaseClient();
  const { data: sections } = await supabase
    .from('site_sections')
    .select('section_key, content')
    .in('section_key', HOME_KEYS);

  const byKey = new Map<string, unknown>();
  for (const row of sections || []) {
    byKey.set(row.section_key, row.content);
  }

  const storedHero = byKey.get('home_hero') as Partial<HomeHeroContent> | undefined;
  const hero: HomeHeroContent = {
    ...DEFAULT_HOME_HERO,
    ...(storedHero ?? {}),
    trust_avatars:
      Array.isArray(storedHero?.trust_avatars) && storedHero.trust_avatars.length > 0
        ? storedHero.trust_avatars
        : DEFAULT_HOME_HERO.trust_avatars,
    ecosystem_svg_url: storedHero?.ecosystem_svg_url ?? DEFAULT_HOME_HERO.ecosystem_svg_url ?? '',
    ecosystem_svg_alt: storedHero?.ecosystem_svg_alt ?? DEFAULT_HOME_HERO.ecosystem_svg_alt ?? 'Source 365 Digital Ecosystem Animated Diagram',
    ecosystem_animation_enabled: storedHero?.ecosystem_animation_enabled ?? DEFAULT_HOME_HERO.ecosystem_animation_enabled,
    ecosystem_orbits_enabled: storedHero?.ecosystem_orbits_enabled ?? DEFAULT_HOME_HERO.ecosystem_orbits_enabled,
    ecosystem_card_float_enabled: storedHero?.ecosystem_card_float_enabled ?? DEFAULT_HOME_HERO.ecosystem_card_float_enabled,
    ecosystem_cards:
      Array.isArray(storedHero?.ecosystem_cards) && storedHero.ecosystem_cards.length === 8
        ? storedHero.ecosystem_cards
        : DEFAULT_HOME_HERO.ecosystem_cards,
  };

  return (
    <HomePageClient
      hero={hero}
      services={(byKey.get('home_services') as HomeServicesContent) ?? DEFAULT_HOME_SERVICES}
      process={(byKey.get('home_process') as HomeProcessContent) ?? DEFAULT_HOME_PROCESS}
      overview={(byKey.get('home_overview') as HomeOverviewContent) ?? DEFAULT_HOME_OVERVIEW}
      whyUs={(byKey.get('home_why_us') as HomeWhyUsContent) ?? DEFAULT_HOME_WHY_US}
      whyUsMedia={(byKey.get('home_why_us_media') as WhyUsMediaContent) ?? DEFAULT_WHY_US_MEDIA}
      audit={(byKey.get('home_audit') as HomeAuditContent) ?? DEFAULT_HOME_AUDIT}
      cta={(byKey.get('home_cta') as HomeCtaContent) ?? DEFAULT_HOME_CTA}
    />
  );
}

export default function AdminHomePage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminHomeLoader />
    </Suspense>
  );
}
