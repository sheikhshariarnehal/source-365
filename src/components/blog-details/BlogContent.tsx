import Image, { StaticImageData } from 'next/image';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import RevealAnimation from '../animation/RevealAnimation';
import Comment from './Comment';
import ShareLink from './ShareLink';

interface BlogContentInput {
  content: string;
  contentHtml?: string;
  data: {
    title?: string;
    author?: string;
    authorImage?: string | StaticImageData;
    publishDate?: string;
    readTime?: string;
    thumbnail?: string | StaticImageData;
  };
}

const BlogContent = ({ blog }: { blog: BlogContentInput }) => {
  const safeHtml = blog.contentHtml || null;

  return (
    <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[200px]">
      <div className="main-container">
        <div className="mx-auto max-w-[1209px] space-y-3">
          <RevealAnimation delay={0.1}>
            <h2 className="max-w-[884px]">{blog.data.title}</h2>
          </RevealAnimation>
          <div className="flex items-center gap-3">
            <RevealAnimation delay={0.2}>
              <figure className="size-12 overflow-hidden rounded-full bg-[#ECEAED]">
                <Image
                  src={(blog.data.authorImage as string | StaticImageData) || '/images/ns-avatar-1.png'}
                  className="object-cover object-center"
                  alt={blog.data.author || 'Author avatar'}
                  width={48}
                  height={48}
                  loading="lazy"
                />
              </figure>
            </RevealAnimation>
            <div>
              <RevealAnimation delay={0.3}>
                <h3 className="text-tagline-1 font-medium">{blog.data.author}</h3>
              </RevealAnimation>
              <RevealAnimation delay={0.4}>
                <time
                  dateTime={blog.data.publishDate}
                  className="text-tagline-2 text-secondary/60 dark:text-accent/60 flex items-center gap-2 font-normal">
                  {blog.data.publishDate} <span>&bull;</span> {blog.data.readTime}
                </time>
              </RevealAnimation>
            </div>
          </div>
        </div>
        <RevealAnimation delay={0.4}>
          <figure className="my-10 max-w-full overflow-hidden rounded-lg md:my-[70px] md:rounded-4xl">
            <Image
              src={(blog.data.thumbnail as string | StaticImageData) || '/images/portfolio/growth-scaleup.png'}
              className="h-full w-full object-cover object-center"
              alt={blog.data.title || 'Article cover'}
              width={1200}
              height={700}
            />
          </figure>
        </RevealAnimation>

        <RevealAnimation delay={0.5}>
          {safeHtml ? (
            <article className="details-body" dangerouslySetInnerHTML={{ __html: safeHtml }} />
          ) : (
            <article className="details-body">
              <ReactMarkdown rehypePlugins={[[rehypeSlug]]}>{blog.content}</ReactMarkdown>
            </article>
          )}
        </RevealAnimation>
        <ShareLink />
        <Comment />
      </div>
    </section>
  );
};

export default BlogContent;
