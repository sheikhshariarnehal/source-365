'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';

const safeHrefSchema = z
  .string()
  .trim()
  .min(1, 'Link is required')
  .max(500)
  .refine(
    (val) =>
      val.startsWith('/') ||
      val.startsWith('#') ||
      val.startsWith('https://') ||
      val.startsWith('http://') ||
      val.startsWith('tel:') ||
      val.startsWith('mailto:'),
    'Link must start with /, #, https://, http://, tel:, or mailto:',
  );

const safeMediaUrlSchema = z
  .string()
  .trim()
  .min(1, 'Media URL is required')
  .max(1000)
  .refine(
    (val) => val.startsWith('/') || val.startsWith('https://') || val.startsWith('http://'),
    'Media URL must start with /, https://, or http://',
  );

const homeHeroSchema = z.object({
  heading: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(600),
  primary_cta_label: z.string().trim().min(1).max(80),
  primary_cta_href: safeHrefSchema,
  secondary_cta_label: z.string().trim().min(1).max(80),
  secondary_cta_href: safeHrefSchema,
  trust_badge_count: z.string().trim().min(1).max(16),
  trust_title: z.string().trim().min(1).max(120),
  trust_subtitle: z.string().trim().min(1).max(240),
  trust_avatars: z.array(safeMediaUrlSchema).min(1).max(5),
  show_ecosystem_diagram: z.boolean(),
  ecosystem_svg_url: safeMediaUrlSchema.or(z.literal('')).optional(),
  ecosystem_svg_alt: z.string().trim().max(240).optional(),
  ecosystem_animation_enabled: z.boolean(),
  ecosystem_orbits_enabled: z.boolean(),
  ecosystem_card_float_enabled: z.boolean(),
  ecosystem_cards: z.array(z.object({
    id: z.string().trim().min(1).max(64),
    title: z.string().trim().min(1).max(48),
  })).length(8),
  show_partner_marquee: z.boolean(),
});

const homeServicesSchema = z.object({
  badge: z.string().trim().max(80),
  heading: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(600),
  cta_label: z.string().trim().min(1).max(80),
  cta_href: safeHrefSchema,
  items: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(64),
        icon_type: z.enum(['shape', 'svg', 'lucide']),
        icon: z.string().trim().min(1).max(80),
        title: z.string().trim().min(1).max(120),
        description: z.string().trim().min(1).max(400),
      }),
    )
    .min(1)
    .max(24),
});

const homeProcessSchema = z.object({
  heading: z.string().trim().min(1).max(200),
  steps: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(64),
        step_number: z.string().trim().min(1).max(10),
        title: z.string().trim().min(1).max(120),
        description: z.string().trim().min(1).max(500),
        deliverable: z.string().trim().min(1).max(120),
        handoff: z.string().trim().min(1).max(120),
        icon: z.string().trim().min(1).max(80),
      }),
    )
    .min(1)
    .max(8),
});

const homeOverviewSchema = z.object({
  heading: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(600),
  cta_label: z.string().trim().min(1).max(80),
  cta_href: safeHrefSchema,
  photo_url: safeMediaUrlSchema,
  stats: z
    .array(
      z.object({
        value: z.string().trim().min(1).max(20),
        suffix: z.string().trim().max(12),
        label: z.string().trim().min(1).max(100),
        sublabel: z.string().trim().max(160).optional(),
      }),
    )
    .min(1)
    .max(6),
  trustpilot: z.object({
    rating: z.string().trim().min(1).max(10),
    out_of: z.string().trim().min(1).max(10),
    qualifier: z.string().trim().min(1).max(120),
  }),
});

const homeWhyUsSchema = z.object({
  badge: z.string().trim().max(80),
  heading: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(600),
  cta_label: z.string().trim().min(1).max(80),
  cta_href: safeHrefSchema,
  features: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(64),
        icon_type: z.enum(['shape', 'lucide']),
        icon: z.string().trim().min(1).max(80),
        title: z.string().trim().min(1).max(120),
        description: z.string().trim().min(1).max(400),
        side: z.enum(['left', 'right']),
      }),
    )
    .min(1)
    .max(12),
});

const homeWhyUsMediaSchema = z.object({
  media_type: z.enum(['image', 'video']),
  media_url: safeMediaUrlSchema,
  poster_url: safeMediaUrlSchema.or(z.literal('')),
  alt_text: z.string().trim().max(240),
});

const homeAuditSchema = z.object({
  heading: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(600),
  checklist: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(64),
        title: z.string().trim().min(1).max(160),
        description: z.string().trim().min(1).max(400),
      }),
    )
    .min(1)
    .max(10),
  cta_label: z.string().trim().min(1).max(80),
  cta_href: safeHrefSchema,
  phone_label: z.string().trim().min(1).max(80),
  phone_href: safeHrefSchema,
  image_url: safeMediaUrlSchema,
  image_alt: z.string().trim().max(240),
});

const homeCtaSchema = z.object({
  heading: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(600),
  primary_cta_label: z.string().trim().min(1).max(80),
  primary_cta_href: safeHrefSchema,
  secondary_cta_label: z.string().trim().min(1).max(80),
  secondary_cta_href: safeHrefSchema,
  secondary_open_new_tab: z.boolean(),
});

async function upsertSection(sectionKey: string, content: Record<string, unknown>, tag: string) {
  const { supabase } = await requireAdminAction();

  const { error } = await supabase
    .from('site_sections')
    .upsert({ section_key: sectionKey, content }, { onConflict: 'section_key' });

  if (error) {
    throw new Error(error.message);
  }

  updateTag(tag);
  revalidatePath('/');
  revalidatePath('/admin/home');
  revalidatePath('/admin/site-content');
  return { ok: true };
}

export async function saveHomeHeroSection(input: z.infer<typeof homeHeroSchema>) {
  const parsed = homeHeroSchema.parse(input);
  return upsertSection('home_hero', parsed, CACHE_TAGS.homeHero);
}

export async function saveHomeServicesSection(input: z.infer<typeof homeServicesSchema>) {
  const parsed = homeServicesSchema.parse(input);
  return upsertSection('home_services', parsed, CACHE_TAGS.homeServices);
}

export async function saveHomeProcessSection(input: z.infer<typeof homeProcessSchema>) {
  const parsed = homeProcessSchema.parse(input);
  return upsertSection('home_process', parsed, CACHE_TAGS.homeProcess);
}

export async function saveHomeOverviewSection(input: z.infer<typeof homeOverviewSchema>) {
  const parsed = homeOverviewSchema.parse(input);
  return upsertSection('home_overview', parsed, CACHE_TAGS.homeOverview);
}

export async function saveHomeWhyUsBundle(
  whyUsInput: z.infer<typeof homeWhyUsSchema>,
  mediaInput: z.infer<typeof homeWhyUsMediaSchema>,
) {
  const { supabase } = await requireAdminAction();
  const parsedWhyUs = homeWhyUsSchema.parse(whyUsInput);
  const parsedMedia = homeWhyUsMediaSchema.parse(mediaInput);

  const { error } = await supabase.from('site_sections').upsert(
    [
      { section_key: 'home_why_us', content: parsedWhyUs },
      { section_key: 'home_why_us_media', content: parsedMedia },
    ],
    { onConflict: 'section_key' },
  );

  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.homeWhyUs);
  updateTag(CACHE_TAGS.whyUsMedia);
  revalidatePath('/');
  revalidatePath('/admin/home');
  revalidatePath('/admin/site-content');
  return { ok: true };
}

export async function saveHomeAuditSection(input: z.infer<typeof homeAuditSchema>) {
  const parsed = homeAuditSchema.parse(input);
  return upsertSection('home_audit', parsed, CACHE_TAGS.homeAudit);
}

export async function saveHomeCtaSection(input: z.infer<typeof homeCtaSchema>) {
  const parsed = homeCtaSchema.parse(input);
  return upsertSection('home_cta', parsed, CACHE_TAGS.homeCta);
}
