import 'server-only';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from './server';

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'editor' | 'sales';
  avatar_url: string | null;
}

export async function getOptionalAdmin(): Promise<AdminProfile | null> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('id, email, full_name, role, avatar_url')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile) {
    return null;
  }

  return profile as AdminProfile;
}

export async function requireAdminPage(): Promise<AdminProfile> {
  const admin = await getOptionalAdmin();
  if (!admin) {
    redirect('/admin/login');
  }
  return admin;
}

export async function requireAdminAction(): Promise<{
  admin: AdminProfile;
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>;
}> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Unauthorized: admin session expired. Please sign in again.');
  }

  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('id, email, full_name, role, avatar_url')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile) {
    throw new Error('Forbidden: admin profile required.');
  }

  return {
    admin: profile as AdminProfile,
    supabase,
  };
}
