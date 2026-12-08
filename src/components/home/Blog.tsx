'use client';

import { IBlogPost } from '@/interface';
import RevealAnimation from '../animation/RevealAnimation';
import BlogCardV1 from '../shared/card/BlogCardV1';
import { ButtonWithIcon } from '../ui/button/ButtonWithIcon';

interface BlogProps {
  blogs?: IBlogPost[];
}

const Blog = ({ blogs = [] }: BlogProps) => {
  return (
    <section
      className="bg-white dark:bg-black pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]"
      aria-label="Blog posts and insights">
      <div className="main-container">
        <div className="mb-12 md:mb-14 text-center space-y-3">
          <RevealAnimation delay={0.1}>
            <h2 className="font-medium text-secondary dark:text-accent">Actionable insights from real experts.</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="mx-auto max-w-[600px] leading-relaxed text-secondary/70 dark:text-accent/70 text-balance">
              Stay ahead of trends, updates, and growth strategies with our expert-written blog.
            </p>
          </RevealAnimation>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7 xl:grid-cols-3">
          {blogs.map((blog, index) => (
            <RevealAnimation delay={0.2 + index * 0.1} key={blog.slug}>
              <BlogCardV1
                blog={blog}
                className="bg-background-2 dark:bg-background-8 border border-stroke-1/60 dark:border-stroke-7/60"
              />
            </RevealAnimation>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:mt-12">
          <RevealAnimation delay={0.3}>
            <ButtonWithIcon
              href="/blog"
              label="Explore the blog"
              aria-label="View all blog posts"
            />
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Blog;
