import HeroSection from './sections/HeroSection';
import AchievementsSection from './sections/AchievementsSection';
import Testimonial from '@/components/home/Testimonial';
import FaqSection from './sections/FaqSection';
import CtaSection from './sections/CtaSection';
import type {
  BusinessCtaContent,
  BusinessFaqContent,
  BusinessHeroContent,
  BusinessResultsContent,
  BusinessTestimonialsContent,
  FaqItemRow,
  PartnerStoryRow,
} from '@/lib/data/types';
import { mapPartnerStoryRow } from '@/lib/data/types';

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
  return <main className="bg-white selection:bg-red-500 selection:text-white dark:bg-background-9">
    <HeroSection data={hero} />
    <AchievementsSection data={results} />
    {testimonials?.is_visible !== false && mappedStories.length > 0 && <Testimonial bgClassName="bg-transparent py-16 md:py-20" showBadge badgeText={testimonials?.badge} heading={testimonials?.heading} description={testimonials?.description} stories={mappedStories} />}
    <FaqSection data={faqs} items={faqItems} />
    <CtaSection data={cta} />
  </main>;
}
