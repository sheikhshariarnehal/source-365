'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';

const partnerLogoSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1).max(100),
  light_logo_url: z.string().min(1),
  dark_logo_url: z.string().min(1),
  website_url: z.string().nullable().optional(),
  display_order: z.number().int().default(0),
  is_active: z.boolean().default(true),
});

const sectionKeySchema = z.enum([
  'home_overview',
  'home_why_us_media',
  'about_vision',
  'about_mission',
  'about_success',
  'about_why_choose',
  'site_settings',
]);

export async function savePartnerLogo(input: z.infer<typeof partnerLogoSchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = partnerLogoSchema.parse(input);

  const payload = {
    name: parsed.name.trim(),
    light_logo_url: parsed.light_logo_url.trim(),
    dark_logo_url: parsed.dark_logo_url.trim(),
    website_url: parsed.website_url?.trim() || null,
    display_order: parsed.display_order,
    is_active: parsed.is_active,
  };

  const { error } = parsed.id
    ? await supabase.from('partner_logos').update(payload).eq('id', parsed.id)
    : await supabase.from('partner_logos').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.logos);
  revalidatePath('/');
  revalidatePath('/admin/site-content');
  return { ok: true };
}

export async function deletePartnerLogo(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('partner_logos').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.logos);
  revalidatePath('/');
  revalidatePath('/admin/site-content');
  return { ok: true };
}

export async function saveSiteSection(
  sectionKey: z.infer<typeof sectionKeySchema>,
  content: Record<string, unknown>,
) {
  const { supabase } = await requireAdminAction();
  const cleanKey = sectionKeySchema.parse(sectionKey);

  const { error } = await supabase
    .from('site_sections')
    .upsert({ section_key: cleanKey, content }, { onConflict: 'section_key' });

  if (error) {
    throw new Error(error.message);
  }

  if (cleanKey === 'home_overview') {
    updateTag(CACHE_TAGS.homeOverview);
    revalidatePath('/');
    revalidatePath('/admin/home');
  } else if (cleanKey === 'home_why_us_media') {
    updateTag(CACHE_TAGS.whyUsMedia);
    revalidatePath('/');
    revalidatePath('/admin/home');
  } else if (cleanKey === 'site_settings') {
    updateTag(CACHE_TAGS.settings);
    revalidatePath('/contact-us');
    revalidatePath('/');
  } else {
    updateTag(CACHE_TAGS.aboutSections);
    revalidatePath('/about');
  }

  revalidatePath('/admin/site-content');
  revalidatePath('/admin/settings');
  return { ok: true };
}
