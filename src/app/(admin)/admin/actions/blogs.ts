'use server';

import { sanitizeHtml } from '@/lib/security/sanitizeHtml';
import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';

const blogSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().min(2).max(150),
  title: z.string().min(2).max(200),
  tag: z.string().min(1).max(60),
  author: z.string().min(1).max(100),
  author_image_url: z.string().min(1).default('/images/ns-avatar-1.png'),
  thumbnail_url: z.string().min(1),
  description: z.string().min(10).max(500),
  content_html: z.string().min(1),
  read_time: z.string().min(1).max(40),
  publish_date: z.string().min(4),
  is_published: z.boolean().default(true),
});

export async function saveBlogPost(input: z.infer<typeof blogSchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = blogSchema.parse(input);
  const cleanHtml = sanitizeHtml(parsed.content_html);

  const payload = {
    slug: parsed.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
    title: parsed.title.trim(),
    tag: parsed.tag.trim(),
    author: parsed.author.trim(),
    author_image_url: parsed.author_image_url.trim(),
    thumbnail_url: parsed.thumbnail_url.trim(),
    description: parsed.description.trim(),
    content_html: cleanHtml,
    read_time: parsed.read_time.trim(),
    publish_date: parsed.publish_date,
    is_published: parsed.is_published,
  };

  const { error } = parsed.id
    ? await supabase.from('blog_posts').update(payload).eq('id', parsed.id)
    : await supabase.from('blog_posts').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.blogs);
  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath(`/blog/${payload.slug}`);
  revalidatePath('/admin/blogs');
  return { ok: true };
}

export async function deleteBlogPost(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('blog_posts').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.blogs);
  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath('/admin/blogs');
  return { ok: true };
}
