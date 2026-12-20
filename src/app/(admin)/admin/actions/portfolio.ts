'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';

const stepSchema = z.object({
  phase: z.enum(['01', '02', '03', '04']),
  title: z.enum(['Business Analysis', 'Build Strategy', 'Execution', 'Monitoring & Scale']),
  summary: z.string().min(1),
  output: z.string().default(''),
});

const portfolioSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().min(2).max(120),
  title: z.string().min(2).max(200),
  client_type: z.string().min(1).max(150),
  category: z.enum(['web-development', 'business-scale-up', 'mobile-app-sqa', 'brand-graphics']),
  web_stack: z.enum(['wordpress', 'nextjs', 'mern']).nullable().optional(),
  summary: z.string().min(10),
  thumbnail_url: z.string().min(1),
  gallery: z.array(z.object({ src: z.string().min(1), caption: z.string().default('') })).default([]),
  live_url: z.string().nullable().optional(),
  deliverables: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  highlight: z.string().default(''),
  walkthrough: z.array(stepSchema).length(4),
  featured_on_home: z.boolean().default(false),
  display_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
});

const CATEGORY_LABELS = {
  'web-development': 'Web Development',
  'business-scale-up': 'Business Scale-UP & Marketing',
  'mobile-app-sqa': 'Mobile App & SQA',
  'brand-graphics': 'Brand & Graphics Design',
} as const;

const STACK_LABELS = {
  wordpress: 'WordPress & WooCommerce',
  nextjs: 'Next.js & React',
  mern: 'Full-Stack MERN',
} as const;

const industryNameSchema = z
  .string()
  .trim()
  .min(2, 'Sector name must be at least 2 characters.')
  .max(100, 'Sector name must be 100 characters or fewer.');

function toIndustrySlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function ensurePortfolioIndustry(
  supabase: Awaited<ReturnType<typeof requireAdminAction>>['supabase'],
  rawName: string,
) {
  const name = rawName.trim();
  if (name.length < 2) {
    return null;
  }

  const slug = toIndustrySlug(name) || `sector-${Date.now()}`;

  const { data: existingList } = await supabase
    .from('portfolio_industries')
    .select('id, name, slug, display_order')
    .order('display_order', { ascending: true });

  const list = (existingList ?? []) as Array<{
    id: string;
    name: string;
    slug: string;
    display_order: number;
  }>;

  const existing = list.find(
    (row) => row.name.trim().toLowerCase() === name.toLowerCase() || row.slug === slug,
  );
  if (existing) {
    return existing;
  }

  const nextOrder = list.reduce((max, row) => Math.max(max, row.display_order || 0), 0) + 1;

  const { data: inserted, error } = await supabase
    .from('portfolio_industries')
    .insert({
      name,
      slug,
      display_order: nextOrder,
    })
    .select('id, name, slug, display_order')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return inserted;
}

export async function createPortfolioIndustry(rawName: string) {
  const { supabase } = await requireAdminAction();
  const name = industryNameSchema.parse(rawName);
  const industry = await ensurePortfolioIndustry(supabase, name);

  updateTag(CACHE_TAGS.portfolio);
  revalidatePath('/portfolio');
  revalidatePath('/admin/portfolio');
  return { ok: true, industry };
}

export async function deletePortfolioIndustry(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('portfolio_industries').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.portfolio);
  revalidatePath('/portfolio');
  revalidatePath('/admin/portfolio');
  return { ok: true };
}

export async function savePortfolioProject(input: z.infer<typeof portfolioSchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = portfolioSchema.parse(input);

  const webStack = parsed.category === 'web-development' ? (parsed.web_stack ?? 'nextjs') : null;
  const payload = {
    slug: parsed.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
    title: parsed.title.trim(),
    client_type: parsed.client_type.trim(),
    category: parsed.category,
    category_label: CATEGORY_LABELS[parsed.category],
    web_stack: webStack,
    web_stack_label: webStack ? STACK_LABELS[webStack] : null,
    summary: parsed.summary.trim(),
    thumbnail_url: parsed.thumbnail_url.trim(),
    gallery:
      parsed.gallery.length > 0
        ? parsed.gallery
        : [{ src: parsed.thumbnail_url.trim(), caption: parsed.title.trim() }],
    live_url: parsed.live_url?.trim() || null,
    deliverables: parsed.deliverables.filter(Boolean),
    tags: parsed.tags.filter(Boolean),
    highlight: parsed.highlight.trim() || CATEGORY_LABELS[parsed.category],
    walkthrough: parsed.walkthrough,
    featured_on_home: parsed.featured_on_home,
    display_order: parsed.display_order,
    is_published: parsed.is_published,
  };

  const { error } = parsed.id
    ? await supabase.from('portfolio_projects').update(payload).eq('id', parsed.id)
    : await supabase.from('portfolio_projects').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  // Auto-persist any custom client_type / industry sector for future projects
  await ensurePortfolioIndustry(supabase, payload.client_type);

  updateTag(CACHE_TAGS.portfolio);
  revalidatePath('/');
  revalidatePath('/portfolio');
  revalidatePath(`/portfolio/${payload.slug}`);
  revalidatePath('/admin/portfolio');
  return { ok: true };
}

export async function deletePortfolioProject(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('portfolio_projects').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.portfolio);
  revalidatePath('/');
  revalidatePath('/portfolio');
  revalidatePath('/admin/portfolio');
  return { ok: true };
}
