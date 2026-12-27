'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';

const partnerStorySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(2).max(120),
  role: z.string().min(2).max(150),
  company: z.string().min(1).max(120),
  duration: z.string().min(1).max(20),
  poster_image_url: z.string().min(1),
  video_url: z.string().nullable().optional(),
  headline_quote: z.string().min(4).max(300),
  full_quote: z.string().min(4).max(800),
  caption_lead: z.string().max(150).default(''),
  caption_highlight: z.string().max(120).default(''),
  display_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
  show_on_business_scale_up: z.boolean().default(false),
});

const clientReviewSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(2).max(120),
  position: z.string().min(1).max(120),
  company: z.string().max(120).default(''),
  quote: z.string().min(4).max(800),
  avatar_url: z.string().min(1),
  display_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
});

export async function savePartnerStory(input: z.infer<typeof partnerStorySchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = partnerStorySchema.parse(input);

  const payload = {
    name: parsed.name.trim(),
    role: parsed.role.trim(),
    company: parsed.company.trim(),
    duration: parsed.duration.trim(),
    poster_image_url: parsed.poster_image_url.trim(),
    video_url: parsed.video_url?.trim() || null,
    headline_quote: parsed.headline_quote.trim(),
    full_quote: parsed.full_quote.trim(),
    caption_lead: parsed.caption_lead.trim(),
    caption_highlight: parsed.caption_highlight.trim(),
    display_order: parsed.display_order,
    is_published: parsed.is_published,
    show_on_business_scale_up: parsed.show_on_business_scale_up,
  };

  const { error } = parsed.id
    ? await supabase.from('partner_stories').update(payload).eq('id', parsed.id)
    : await supabase.from('partner_stories').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.partnerStories);
  revalidatePath('/');
  revalidatePath('/business-scale-up');
  revalidatePath('/admin/testimonials');
  return { ok: true };
}

export async function deletePartnerStory(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('partner_stories').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.partnerStories);
  revalidatePath('/');
  revalidatePath('/business-scale-up');
  revalidatePath('/admin/testimonials');
  return { ok: true };
}

export async function saveClientReview(input: z.infer<typeof clientReviewSchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = clientReviewSchema.parse(input);

  const payload = {
    name: parsed.name.trim(),
    position: parsed.position.trim(),
    company: parsed.company.trim(),
    quote: parsed.quote.trim(),
    avatar_url: parsed.avatar_url.trim(),
    display_order: parsed.display_order,
    is_published: parsed.is_published,
  };

  const { error } = parsed.id
    ? await supabase.from('client_reviews').update(payload).eq('id', parsed.id)
    : await supabase.from('client_reviews').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.clientReviews);
  revalidatePath('/about');
  revalidatePath('/admin/testimonials');
  return { ok: true };
}

export async function deleteClientReview(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('client_reviews').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.clientReviews);
  revalidatePath('/about');
  revalidatePath('/admin/testimonials');
  return { ok: true };
}
