import BlogShowcase from '@/components/blog/BlogShowcase';
import FeaturedBlog from '@/components/blog/FeaturedBlog';
import CTA from '@/components/shared/cta/CTA';
import { getPublishedBlogPosts } from '@/lib/data/public';
import { mapBlogRow } from '@/lib/data/types';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Blog & Insights — SOURCE 365',
  description: 'Engineering, Server-Side Tracking, SQA, and performance marketing insights from Source 365.',
};

const BlogPage = async () => {
  const rows = await getPublishedBlogPosts();
  const blogs = rows.map(mapBlogRow);

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <FeaturedBlog blogs={blogs} />
      <BlogShowcase blogs={blogs} />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="!badge-yellow-v2"
        badgeText="Get started"
        ctaHeading="Ready to scale your digital growth?"
        description="Speak with our team about custom engineering, Server-Side Tracking, and Business Scale-UP."
        ctaBtnText="Book Free Consultation"
      />
    </main>
  );
};

export default BlogPage;
