'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';

const categorySchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().min(2).max(80),
  title: z.string().min(2).max(120),
  display_order: z.number().int().default(0),
  is_active: z.boolean().default(true),
});

const faqItemSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid(),
  question: z.string().min(4).max(300),
  answer: z.string().min(4).max(4000),
  display_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
});

export async function saveFaqCategory(input: z.infer<typeof categorySchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = categorySchema.parse(input);

  const payload = {
    slug: parsed.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
    title: parsed.title.trim(),
    display_order: parsed.display_order,
    is_active: parsed.is_active,
  };

  const { error } = parsed.id
    ? await supabase.from('faq_categories').update(payload).eq('id', parsed.id)
    : await supabase.from('faq_categories').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.faqs);
  revalidatePath('/faq');
  revalidatePath('/business-scale-up');
  revalidatePath('/admin/faqs');
  return { ok: true };
}

export async function deleteFaqCategory(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('faq_categories').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.faqs);
  revalidatePath('/faq');
  revalidatePath('/business-scale-up');
  revalidatePath('/admin/faqs');
  return { ok: true };
}

export async function saveFaqItem(input: z.infer<typeof faqItemSchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = faqItemSchema.parse(input);

  const payload = {
    category_id: parsed.category_id,
    question: parsed.question.trim(),
    answer: parsed.answer.trim(),
    display_order: parsed.display_order,
    is_published: parsed.is_published,
  };

  const { error } = parsed.id
    ? await supabase.from('faq_items').update(payload).eq('id', parsed.id)
    : await supabase.from('faq_items').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.faqs);
  revalidatePath('/faq');
  revalidatePath('/business-scale-up');
  revalidatePath('/admin/faqs');
  return { ok: true };
}

export async function deleteFaqItem(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('faq_items').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.faqs);
  revalidatePath('/faq');
  revalidatePath('/business-scale-up');
  revalidatePath('/admin/faqs');
  return { ok: true };
}
