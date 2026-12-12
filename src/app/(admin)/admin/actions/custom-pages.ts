'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { MAX_CUSTOM_PAGE_HTML_BYTES, validateCustomPageSlug } from '@/lib/custom-pages/slug';
import type { CustomPageRow } from '@/lib/data/types';
import { requireAdminAction } from '@/lib/supabase/auth';

const customPageSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1, 'Page name is required.').max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .superRefine((slug, ctx) => {
      const result = validateCustomPageSlug(slug);
      if (!result.ok) {
        ctx.addIssue({ code: 'custom', message: result.reason });
      }
    }),
  html_content: z
    .string()
    .refine(
      (value) => Buffer.byteLength(value, 'utf8') <= MAX_CUSTOM_PAGE_HTML_BYTES,
      'HTML is too large (max ~2 MB). Move big images to the asset uploader.',
    ),
  meta_title: z.string().trim().max(200).nullable().optional(),
  meta_description: z.string().trim().max(500).nullable().optional(),
  no_index: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

export type CustomPageInput = z.input<typeof customPageSchema>;

function revalidateCustomPage(...slugs: Array<string | null | undefined>) {
  updateTag(CACHE_TAGS.customPages);
  for (const slug of new Set(slugs.filter(Boolean))) {
    revalidatePath(`/${slug}`);
    revalidatePath(`/api/custom-pages/${slug}`);
  }
  revalidatePath('/admin/site-content');
}

export async function getCustomPageForEdit(id: string): Promise<CustomPageRow> {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { data, error } = await supabase.from('custom_pages').select('*').eq('id', cleanId).maybeSingle();
  if (error) {
    throw new Error(error.message);
  }
  if (!data) {
    throw new Error('Custom page not found. It may have been deleted.');
  }
  return data as CustomPageRow;
}

export async function saveCustomPage(input: CustomPageInput) {
  const { supabase } = await requireAdminAction();
  const result = customPageSchema.safeParse(input);
  if (!result.success) {
    throw new Error(result.error.issues[0]?.message ?? 'Invalid custom page.');
  }
  const parsed = result.data;

  const payload = {
    title: parsed.title,
    slug: parsed.slug,
    html_content: parsed.html_content,
    meta_title: parsed.meta_title || null,
    meta_description: parsed.meta_description || null,
    no_index: parsed.no_index,
    is_published: parsed.is_published,
  };

  let previousSlug: string | null = null;
  if (parsed.id) {
    const { data: existing } = await supabase.from('custom_pages').select('slug').eq('id', parsed.id).maybeSingle();
    previousSlug = existing?.slug ?? null;
  }

  const { error } = parsed.id
    ? await supabase.from('custom_pages').update(payload).eq('id', parsed.id)
    : await supabase.from('custom_pages').insert(payload);

  if (error) {
    if (error.code === '23505') {
      throw new Error(`Another custom page already uses "/${parsed.slug}". Choose a different slug.`);
    }
    throw new Error(error.message);
  }

  revalidateCustomPage(parsed.slug, previousSlug);
  return { ok: true, slug: parsed.slug };
}

export async function deleteCustomPage(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { data: deleted, error } = await supabase
    .from('custom_pages')
    .delete()
    .eq('id', cleanId)
    .select('slug')
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  revalidateCustomPage(deleted?.slug);
  return { ok: true };
}
