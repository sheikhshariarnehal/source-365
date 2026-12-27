import { Metadata } from 'next';
import BusinessScaleUpView from '@/components/business-scale-up/BusinessScaleUpView';
import {
  getBusinessCtaSection,
  getBusinessFaqSection,
  getBusinessHeroSection,
  getBusinessResultsSection,
  getBusinessScaleUpFaqs,
  getBusinessScaleUpStories,
  getBusinessTestimonialsSection,
} from '@/lib/data/public';
import { DEFAULT_BUSINESS_HERO } from '@/lib/business-scale-up/defaults';
import { defaultMetadata } from '@/utils/generateMetaData';

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getBusinessHeroSection();
  const content = { ...DEFAULT_BUSINESS_HERO, ...(hero ?? {}) };
  return { ...defaultMetadata, title: content.seo_title, description: content.seo_description };
}

export default async function BusinessScaleUpPage() {
  const [hero, results, testimonials, faqs, cta, faqItems, stories] = await Promise.all([
    getBusinessHeroSection(), getBusinessResultsSection(), getBusinessTestimonialsSection(), getBusinessFaqSection(), getBusinessCtaSection(), getBusinessScaleUpFaqs(), getBusinessScaleUpStories(),
  ]);
  return <BusinessScaleUpView hero={hero} results={results} testimonials={testimonials} faqs={faqs} cta={cta} faqItems={faqItems} stories={stories} />;
}
