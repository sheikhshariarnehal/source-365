import BlogContent from '@/components/blog-details/BlogContent';
import CTA from '@/components/shared/cta/CTA';
import { getBlogPostBySlug, getPublishedBlogPosts } from '@/lib/data/public';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

export async function generateStaticParams() {
  const rows = await getPublishedBlogPosts();
  return rows.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return defaultMetadata;
  }
  return {
    ...defaultMetadata,
    title: `${post.title} — SOURCE 365`,
    description: post.description,
  };
}

async function BlogArticleBody({ slug }: { slug: string }) {
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  return (
    <BlogContent
      blog={{
        content: '',
        contentHtml: post.content_html,
        data: {
          title: post.title,
          author: post.author,
          authorImage: post.author_image_url,
          publishDate: post.publish_date,
          readTime: post.read_time,
          thumbnail: post.thumbnail_url,
        },
      }}
    />
  );
}

const BlogDetailsPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <BlogArticleBody slug={slug} />
      </Suspense>
      <CTA
        className="dark:bg-background-7 bg-white"
        badgeClass="!badge-yellow-v2"
        badgeText="Get started"
        ctaHeading="Ready to put these strategies into action?"
        description="Book a consultation with Source 365 for custom development and performance marketing."
        ctaBtnText="Book Consultation"
      />
    </main>
  );
};

export default BlogDetailsPage;
