import React from 'react';
import BlogsClient from '@/components/admin/modules/BlogsClient';
import type { BlogPostRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function AdminBlogsPage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from('blog_posts').select('*').order('publish_date', { ascending: false });

  return <BlogsClient initialPosts={(data as BlogPostRow[]) ?? []} />;
}
