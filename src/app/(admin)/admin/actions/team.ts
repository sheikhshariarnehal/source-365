'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';

const teamMemberSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(2).max(120),
  role: z.string().min(2).max(120),
  location: z.string().min(1).max(120).default('Dhaka, Bangladesh'),
  avatar_url: z.string().min(1),
  social_links: z
    .object({
      facebook: z.string().optional(),
      dribbble: z.string().optional(),
      github: z.string().optional(),
      linkedin: z.string().optional(),
    })
    .default({}),
  display_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
});

export async function saveTeamMember(input: z.infer<typeof teamMemberSchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = teamMemberSchema.parse(input);

  const cleanSocial: Record<string, string> = {};
  for (const [k, v] of Object.entries(parsed.social_links)) {
    if (v && v.trim()) {
      cleanSocial[k] = v.trim();
    }
  }

  const payload = {
    name: parsed.name.trim(),
    role: parsed.role.trim(),
    location: parsed.location.trim(),
    avatar_url: parsed.avatar_url.trim(),
    social_links: cleanSocial,
    display_order: parsed.display_order,
    is_published: parsed.is_published,
  };

  const { error } = parsed.id
    ? await supabase.from('team_members').update(payload).eq('id', parsed.id)
    : await supabase.from('team_members').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.team);
  revalidatePath('/about');
  revalidatePath('/admin/team');
  return { ok: true };
}

export async function deleteTeamMember(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('team_members').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  updateTag(CACHE_TAGS.team);
  revalidatePath('/about');
  revalidatePath('/admin/team');
  return { ok: true };
}
