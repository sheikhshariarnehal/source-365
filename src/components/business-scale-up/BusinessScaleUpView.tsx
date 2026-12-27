import HeroSection from './sections/HeroSection';
import AchievementsSection from './sections/AchievementsSection';
import Testimonial from '@/components/home/Testimonial';
import FaqSection from './sections/FaqSection';
import CtaSection from './sections/CtaSection';
import { mapPartnerStoryRow, type BusinessCtaContent, type BusinessFaqContent, type BusinessHeroContent, type BusinessResultsContent, type BusinessTestimonialsContent, type FaqItemRow, type PartnerStoryRow } from '@/lib/data/types';

import { DEFAULT_BUSINESS_TESTIMONIALS } from '@/lib/business-scale-up/defaults';

interface BusinessScaleUpViewProps {
  hero?: BusinessHeroContent | null;
  results?: BusinessResultsContent | null;
  testimonials?: BusinessTestimonialsContent | null;
  faqs?: BusinessFaqContent | null;
  cta?: BusinessCtaContent | null;
  faqItems?: FaqItemRow[];
  stories?: PartnerStoryRow[];
}

export default function BusinessScaleUpView({ hero, results, testimonials, faqs, cta, faqItems = [], stories = [] }: BusinessScaleUpViewProps) {
  const mappedStories = stories.map(mapPartnerStoryRow);
  const testimonialContent = { ...DEFAULT_BUSINESS_TESTIMONIALS, ...(testimonials ?? {}) };
  return <main className="bg-white selection:bg-red-500 selection:text-white dark:bg-background-9">
    <HeroSection data={hero} />
    <AchievementsSection data={results} />
    {testimonialContent.is_visible && mappedStories.length > 0 && <Testimonial bgClassName="bg-transparent py-16 md:py-20" showBadge badgeText={testimonialContent.badge} heading={testimonialContent.heading} description={testimonialContent.description} stories={mappedStories} />}
    <FaqSection data={faqs} items={faqItems} />
    <CtaSection data={cta} />
  </main>;
}
