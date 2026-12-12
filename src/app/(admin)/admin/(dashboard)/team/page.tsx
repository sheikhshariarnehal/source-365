import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import TeamClient from '@/components/admin/modules/TeamClient';
import type { TeamMemberRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminTeamContent() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from('team_members').select('*').order('display_order', { ascending: true });

  return <TeamClient initialMembers={(data as TeamMemberRow[]) ?? []} />;
}

export default function AdminTeamPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminTeamContent />
    </Suspense>
  );
}
