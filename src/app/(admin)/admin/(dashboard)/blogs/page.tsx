import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import BlogsClient from '@/components/admin/modules/BlogsClient';
import type { BlogPostRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminBlogsContent() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from('blog_posts').select('*').order('publish_date', { ascending: false });

  return <BlogsClient initialPosts={(data as BlogPostRow[]) ?? []} />;
}

export default function AdminBlogsPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminBlogsContent />
    </Suspense>
  );
}
