'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { CACHE_TAGS } from '@/lib/cache/tags';
import { requireAdminAction } from '@/lib/supabase/auth';
import {
  type TrackingSettings,
  validateTrackingSettingsInput,
} from '@/lib/tracking/config';

export type SaveTrackingResult =
  | { ok: true; data: TrackingSettings }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export async function saveTrackingSettings(
  input: TrackingSettings,
): Promise<SaveTrackingResult> {
  const { admin, supabase } = await requireAdminAction();

  if (admin.role !== 'super_admin') {
    return {
      ok: false,
      error: 'Forbidden: only Super Admins can modify tracking credentials.',
    };
  }

  const validated = validateTrackingSettingsInput(input);
  if (!validated.ok) {
    return {
      ok: false,
      error: validated.error,
      fieldErrors: validated.fieldErrors,
    };
  }

  const { error } = await supabase
    .from('site_sections')
    .upsert(
      { section_key: 'tracking_settings', content: validated.data },
      { onConflict: 'section_key' },
    );

  if (error) {
    return { ok: false, error: error.message };
  }

  updateTag(CACHE_TAGS.tracking);
  revalidatePath('/', 'layout');
  revalidatePath('/admin/tracking');

  return { ok: true, data: validated.data };
}
