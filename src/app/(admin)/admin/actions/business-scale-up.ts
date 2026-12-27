'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';

const href = z.string().trim().min(1).max(800).refine(
  (value) => value.startsWith('/') || value.startsWith('#') || value.startsWith('http://') || value.startsWith('https://') || value.startsWith('tel:') || value.startsWith('mailto:'),
  'Enter a valid relative, anchor, web, telephone, or email link.',
);
const media = z.string().trim().max(1000).refine(
  (value) => !value || value.startsWith('/') || value.startsWith('http://') || value.startsWith('https://'),
  'Enter a valid relative or web media URL.',
);
const text = (max: number) => z.string().trim().min(1).max(max);
const visibility = z.object({ is_visible: z.boolean() });

const heroSchema = visibility.extend({
  seo_title: text(160), seo_description: text(320), heading: text(160), description: text(900),
  badges: z.array(text(120)).min(1).max(3), primary_cta_label: text(80), primary_cta_href: href,
  secondary_cta_label: text(80), secondary_cta_href: href, image_url: media, image_alt: text(240),
  phone_label: text(80), phone_href: href, website_label: text(120), website_href: href,
});
const resultsSchema = visibility.extend({
  badge: text(100), heading: text(200), description: z.string().trim().max(600),
  cards: z.array(z.object({ id: text(64), icon: text(80), value: text(32), suffix: z.string().trim().max(40), label: text(120), sublabel: text(180) })).min(2).max(6),
});
const wrapperSchema = visibility.extend({ badge: text(100), heading: text(200), description: text(600) });
const ctaSchema = visibility.extend({
  badge: text(100), heading: text(200), description: text(600), phone_label: text(80), phone_href: href,
  website_label: text(120), website_href: href, primary_cta_label: text(80), primary_cta_href: href,
  secondary_cta_label: text(80), secondary_cta_href: href,
});

async function save(sectionKey: string, content: Record<string, unknown>, tag: string) {
  const { supabase } = await requireAdminAction();
  const { error } = await supabase.from('site_sections').upsert({ section_key: sectionKey, content }, { onConflict: 'section_key' });
  if (error) {throw new Error(error.message);}
  updateTag(tag);
  revalidatePath('/business-scale-up');
  revalidatePath('/admin/site-content');
  return { ok: true };
}

export async function saveBusinessHero(input: z.infer<typeof heroSchema>) { return save('business_hero', heroSchema.parse(input), CACHE_TAGS.businessHero); }
export async function saveBusinessResults(input: z.infer<typeof resultsSchema>) { return save('business_results', resultsSchema.parse(input), CACHE_TAGS.businessResults); }
export async function saveBusinessTestimonials(input: z.infer<typeof wrapperSchema>) { return save('business_testimonials', wrapperSchema.parse(input), CACHE_TAGS.businessTestimonials); }
export async function saveBusinessFaqWrapper(input: z.infer<typeof wrapperSchema>) { return save('business_faq', wrapperSchema.parse(input), CACHE_TAGS.businessFaq); }
export async function saveBusinessCta(input: z.infer<typeof ctaSchema>) { return save('business_cta', ctaSchema.parse(input), CACHE_TAGS.businessCta); }
