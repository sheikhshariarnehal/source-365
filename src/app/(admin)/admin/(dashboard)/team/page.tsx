import React from 'react';
import TeamClient from '@/components/admin/modules/TeamClient';
import type { TeamMemberRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function AdminTeamPage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from('team_members').select('*').order('display_order', { ascending: true });

  return <TeamClient initialMembers={(data as TeamMemberRow[]) ?? []} />;
}
