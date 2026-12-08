import { IBlogPost } from '@/interface';
import { cn } from '@/utils/cn';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface BlogCardV1Props {
  blog: IBlogPost;
  className?: string;
}

const BlogCardV1 = ({ blog, className }: BlogCardV1Props) => {
  return (
    <article className="h-full">
      <div
        className={cn(
          'group bg-background-2 dark:bg-background-8 relative flex h-full flex-col overflow-hidden rounded-[20px] border border-stroke-1/60 dark:border-stroke-7/60 transition-colors duration-300 hover:border-primary-500/35 dark:hover:border-primary-400/35',
          className,
        )}>
        <figure className="h-[240px] w-full overflow-hidden">
          <Image
            src={blog?.thumbnail}
            width={409}
            height={250}
            alt={blog?.title || 'Source 365 blog article'}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </figure>
        <div className="flex flex-1 flex-col justify-between space-y-5 p-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/blog?category=${blog?.tag.toLowerCase()}`}
                className="inline-flex items-center rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-500/15 dark:bg-primary-500/15 dark:text-primary-400">
                {blog?.tag}
              </Link>
              <span rel="author" className="text-xs text-secondary/65 dark:text-accent/65 font-normal">
                {blog?.author}
              </span>
              <span aria-hidden="true" className="size-1 rounded-full bg-secondary/25 dark:bg-accent/25" />
              <time
                dateTime={blog?.publishDate}
                className="text-xs text-secondary/65 dark:text-accent/65 font-normal tabular-nums">
                {blog?.publishDate}
              </time>
            </div>
            <div>
              <h3 className="text-heading-5 mb-2 font-semibold text-secondary dark:text-accent line-clamp-2">
                <Link
                  href={`/blog/${blog.slug}`}
                  className="transition-colors hover:text-primary-600 dark:hover:text-primary-400"
                  aria-label={`Read more about ${blog?.title}`}>
                  {blog?.title}
                </Link>
              </h3>
              <p className="text-sm text-secondary/70 dark:text-accent/70 line-clamp-2 leading-relaxed">
                {blog?.description}
              </p>
            </div>
          </div>

          <div className="pt-1">
            <Link
              href={`/blog/${blog.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary dark:text-accent transition-colors hover:text-primary-600 dark:hover:text-primary-400"
              aria-label={`Read full article: ${blog?.title}`}>
              <span>Read article</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCardV1;
