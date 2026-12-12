import { createBrowserSupabaseClient } from './client';

export type StorageBucket = 'images' | 'videos';

/** Uploads a file to a public Supabase Storage bucket and returns its public URL. */
export async function uploadPublicFile(file: File, bucket: StorageBucket, folder: string): Promise<string> {
  const supabase = createBrowserSupabaseClient();
  const safeExt =
    file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || (bucket === 'videos' ? 'mp4' : 'png');
  const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

  const { error } = await supabase.storage.from(bucket).upload(filePath, file, {
    cacheControl: '31536000',
    upsert: false,
  });
  if (error) {
    throw new Error(error.message);
  }

  return supabase.storage.from(bucket).getPublicUrl(filePath).data.publicUrl;
}
