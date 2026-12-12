import React, { Suspense } from 'react';
import AdminPageSkeleton from '@/components/admin/AdminPageSkeleton';
import OverviewClient from '@/components/admin/modules/OverviewClient';
import type { ConsultationInquiryRow } from '@/lib/data/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

async function AdminOverviewContent() {
  const supabase = await createServerSupabaseClient();

  const [
    { count: totalInquiries },
    { count: newInquiries },
    { count: publishedPortfolio },
    { count: publishedBlogs },
    { data: recentInquiries },
  ] = await Promise.all([
    supabase.from('consultation_inquiries').select('id', { count: 'exact', head: true }),
    supabase.from('consultation_inquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('portfolio_projects').select('id', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('blog_posts').select('id', { count: 'exact', head: true }).eq('is_published', true),
    supabase
      .from('consultation_inquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(6),
  ]);

  return (
    <OverviewClient
      counts={{
        totalInquiries: totalInquiries ?? 0,
        newInquiries: newInquiries ?? 0,
        publishedPortfolio: publishedPortfolio ?? 0,
        publishedBlogs: publishedBlogs ?? 0,
      }}
      recentInquiries={(recentInquiries as ConsultationInquiryRow[]) ?? []}
    />
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <AdminOverviewContent />
    </Suspense>
  );
}
