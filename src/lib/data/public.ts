import 'server-only';
import { sanitizeHtml } from '@/lib/security/sanitizeHtml';
import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { createPublicSupabaseClient } from '@/lib/supabase/public';
import { parseTrackingSettings, type TrackingSettings } from '@/lib/tracking/config';
import type {
  AboutMissionContent,
  AboutSuccessContent,
  AboutVisionContent,
  AboutWhyChooseContent,
  BlogPostRow,
  BusinessCtaContent,
  BusinessFaqContent,
  BusinessHeroContent,
  BusinessResultsContent,
  BusinessTestimonialsContent,
  ClientReviewRow,
  CustomPageRow,
  FaqCategoryWithItems,
  HomeAuditContent,
  HomeCtaContent,
  HomeHeroContent,
  HomeOverviewContent,
  HomeProcessContent,
  HomeServicesContent,
  HomeWhyUsContent,
  PartnerLogoRecord,
  PartnerStoryRow,
  PortfolioProjectRow,
  SiteSettingsContent,
  TeamMemberRow,
  WhyUsMediaContent,
} from './types';

export async function getPartnerLogos(): Promise<PartnerLogoRecord[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.logos);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('partner_logos')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  return (data as PartnerLogoRecord[]) ?? [];
}

export async function getPublishedPortfolioProjects(): Promise<PortfolioProjectRow[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.portfolio);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('portfolio_projects')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  return (data as PortfolioProjectRow[]) ?? [];
}

export async function getFeaturedPortfolioProjects(limit = 6): Promise<PortfolioProjectRow[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.portfolio);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('portfolio_projects')
    .select('*')
    .eq('is_published', true)
    .eq('featured_on_home', true)
    .order('display_order', { ascending: true })
    .limit(limit);

  return (data as PortfolioProjectRow[]) ?? [];
}

export async function getPortfolioProjectBySlug(slug: string): Promise<PortfolioProjectRow | null> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.portfolio);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('portfolio_projects')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  return (data as PortfolioProjectRow) ?? null;
}

export async function getPublishedPartnerStories(): Promise<PartnerStoryRow[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.partnerStories);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('partner_stories')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  return (data as PartnerStoryRow[]) ?? [];
}

export async function getPublishedClientReviews(): Promise<ClientReviewRow[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.clientReviews);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('client_reviews')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  return (data as ClientReviewRow[]) ?? [];
}

export async function getPublishedBlogPosts(limit?: number): Promise<BlogPostRow[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.blogs);

  const supabase = createPublicSupabaseClient();
  let query = supabase
    .from('blog_posts')
    .select('*')
    .eq('is_published', true)
    .order('publish_date', { ascending: false });

  if (limit) {
    query = query.limit(limit);
  }

  const { data } = await query;
  return (data as BlogPostRow[]) ?? [];
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostRow | null> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.blogs);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  if (!data) {
    return null;
  }
  const row = data as BlogPostRow;
  return {
    ...row,
    content_html: row.content_html ? sanitizeHtml(row.content_html) : '',
  };
}

export async function getPublishedTeamMembers(): Promise<TeamMemberRow[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.team);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('team_members')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  return (data as TeamMemberRow[]) ?? [];
}

export async function getPublishedFaqs(): Promise<FaqCategoryWithItems[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.faqs);

  const supabase = createPublicSupabaseClient();
  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase
      .from('faq_categories')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true }),
    supabase
      .from('faq_items')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true }),
  ]);

  const catList = (categories as Array<FaqCategoryWithItems>) ?? [];
  const itemList = (items as FaqCategoryWithItems['items']) ?? [];

  return catList.map((cat) => ({
    ...cat,
    items: itemList.filter((item) => item.category_id === cat.id),
  }));
}

async function getSiteSectionRaw<T>(sectionKey: string, tag: string): Promise<T | null> {
  'use cache';
  cacheLife('days');
  cacheTag(tag);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('site_sections')
    .select('content')
    .eq('section_key', sectionKey)
    .maybeSingle();

  return (data?.content as T) ?? null;
}

export const getBusinessHeroSection = () =>
  getSiteSectionRaw<BusinessHeroContent>('business_hero', CACHE_TAGS.businessHero);

export const getBusinessResultsSection = () =>
  getSiteSectionRaw<BusinessResultsContent>('business_results', CACHE_TAGS.businessResults);

export const getBusinessTestimonialsSection = () =>
  getSiteSectionRaw<BusinessTestimonialsContent>('business_testimonials', CACHE_TAGS.businessTestimonials);

export const getBusinessFaqSection = () =>
  getSiteSectionRaw<BusinessFaqContent>('business_faq', CACHE_TAGS.businessFaq);

export const getBusinessCtaSection = () =>
  getSiteSectionRaw<BusinessCtaContent>('business_cta', CACHE_TAGS.businessCta);

export async function getBusinessScaleUpFaqs(): Promise<FaqCategoryWithItems['items']> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.faqs);

  const supabase = createPublicSupabaseClient();
  const { data: category } = await supabase
    .from('faq_categories')
    .select('id')
    .eq('slug', 'business-scale-up')
    .eq('is_active', true)
    .maybeSingle();

  if (!category) {return [];}

  const { data } = await supabase
    .from('faq_items')
    .select('*')
    .eq('category_id', category.id)
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  return (data as FaqCategoryWithItems['items']) ?? [];
}

export async function getBusinessScaleUpStories(): Promise<PartnerStoryRow[]> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.partnerStories);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('partner_stories')
    .select('*')
    .eq('is_published', true)
    .eq('show_on_business_scale_up', true)
    .order('display_order', { ascending: true });

  return (data as PartnerStoryRow[]) ?? [];
}

export const getHomeHeroSection = () =>
  getSiteSectionRaw<HomeHeroContent>('home_hero', CACHE_TAGS.homeHero);

export const getHomeServicesSection = () =>
  getSiteSectionRaw<HomeServicesContent>('home_services', CACHE_TAGS.homeServices);

export const getHomeProcessSection = () =>
  getSiteSectionRaw<HomeProcessContent>('home_process', CACHE_TAGS.homeProcess);

export const getHomeOverviewSection = () =>
  getSiteSectionRaw<HomeOverviewContent>('home_overview', CACHE_TAGS.homeOverview);

export const getHomeWhyUsSection = () =>
  getSiteSectionRaw<HomeWhyUsContent>('home_why_us', CACHE_TAGS.homeWhyUs);

export const getWhyUsMediaSection = () =>
  getSiteSectionRaw<WhyUsMediaContent>('home_why_us_media', CACHE_TAGS.whyUsMedia);

export const getHomeAuditSection = () =>
  getSiteSectionRaw<HomeAuditContent>('home_audit', CACHE_TAGS.homeAudit);

export const getHomeCtaSection = () =>
  getSiteSectionRaw<HomeCtaContent>('home_cta', CACHE_TAGS.homeCta);

export const getAboutVisionSection = () =>
  getSiteSectionRaw<AboutVisionContent>('about_vision', CACHE_TAGS.aboutSections);

export const getAboutMissionSection = () =>
  getSiteSectionRaw<AboutMissionContent>('about_mission', CACHE_TAGS.aboutSections);

export const getAboutSuccessSection = () =>
  getSiteSectionRaw<AboutSuccessContent>('about_success', CACHE_TAGS.aboutSections);

export const getAboutWhyChooseSection = () =>
  getSiteSectionRaw<AboutWhyChooseContent>('about_why_choose', CACHE_TAGS.aboutSections);

export const getSiteSettings = () =>
  getSiteSectionRaw<SiteSettingsContent>('site_settings', CACHE_TAGS.settings);

export async function getTrackingSettings(): Promise<TrackingSettings> {
  const raw = await getSiteSectionRaw<unknown>('tracking_settings', CACHE_TAGS.tracking);
  return parseTrackingSettings(raw);
}

export async function getPublishedCustomPageBySlug(slug: string): Promise<CustomPageRow | null> {
  'use cache';
  cacheLife('days');
  cacheTag(CACHE_TAGS.customPages);

  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from('custom_pages')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  return (data as CustomPageRow) ?? null;
}
