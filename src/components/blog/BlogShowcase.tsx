import { IBlogPost } from '@/interface';
import RevealAnimation from '../animation/RevealAnimation';
import BlogPaginationWrapper from './BlogPaginationWrapper';

const BlogShowcase = ({ blogs = [] }: { blogs?: IBlogPost[] }) => {
  return (
    <section className="py-14 md:py-16 lg:py-[88px] xl:py-[100px]">
      <div className="main-container">
        <div className="mb-10 space-y-3 text-center md:mb-[70px]">
          <RevealAnimation delay={0.1}>
            <h2>
              Our recent <span className="text-primary-500 inline-block">insights &amp; guides</span>
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="mx-auto max-w-[738px]">
              Actionable breakdowns from Source 365 engineers and growth strategists covering custom development,
              Server-Side Tracking, SQA, and performance marketing.
            </p>
          </RevealAnimation>
        </div>

        <BlogPaginationWrapper blogs={blogs} />
      </div>
    </section>
  );
};

BlogShowcase.displayName = 'BlogShowcase';
export default BlogShowcase;
