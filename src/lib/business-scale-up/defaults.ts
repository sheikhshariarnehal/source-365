import type {
  BusinessCtaContent,
  BusinessFaqContent,
  BusinessHeroContent,
  BusinessResultsContent,
  BusinessTestimonialsContent,
} from '@/lib/data/types';

export const DEFAULT_BUSINESS_HERO: BusinessHeroContent = {
  is_visible: true,
  seo_title: 'Business Scale-UP Service — SOURCE 365',
  seo_description:
    'Smart Strategy. Stronger Presence. Sustainable Growth. Source 365 Business Scale-UP Service offers complete platform allocation, tailored content strategy, targeted ads management, and dedicated marketing leadership.',
  heading: 'BUSINESS SCALE-UP SERVICE',
  description:
    'Stop wasting marketing budget on unmonitored ad campaigns. Our all-inclusive Business Scale-UP service equips your brand with a dedicated Marketing Manager, structured monthly content planning, active ad scaling, and strict budget protection.',
  badges: [
    'Starting from ৳15,000/Month',
    'Ads Kill & Scale Protocol',
    'Dedicated Marketing Manager',
  ],
  primary_cta_label: 'View Pricing Plans',
  primary_cta_href: '#pricing-plans',
  secondary_cta_label: 'Chat on WhatsApp',
  secondary_cta_href:
    'https://wa.me/8801408185323?text=Hello%20Source%20365%2C%20I%20want%20to%20scale%20my%20business%20with%20the%20Business%20Scale-UP%20Service',
  image_url: '',
  image_alt: 'Digital marketing social media and data analysis',
  phone_label: '01408 185323',
  phone_href: 'tel:01408185323',
  website_label: 'source365.org',
  website_href: 'https://www.source365.org',
};

export const DEFAULT_BUSINESS_RESULTS: BusinessResultsContent = {
  is_visible: true,
  badge: 'Proven Track Record',
  heading: 'Results That Build Long-Term Business Equity',
  description: '',
  cards: [
    { id: 'result-1', icon: 'rocket', value: '140+', suffix: '', label: 'Campaigns Scaled', sublabel: 'Across Meta & Google' },
    { id: 'result-2', icon: 'trending-up', value: '4.5x', suffix: '', label: 'Avg. Ad Return (ROAS)', sublabel: 'Proven growth multiplier' },
    { id: 'result-3', icon: 'calendar', value: '365', suffix: ' Days', label: 'Dedicated Support', sublabel: 'Active continuous supervision' },
    { id: 'result-4', icon: 'heart-handshake', value: '98%', suffix: '', label: 'Client Retention Rate', sublabel: 'Long-term business equity' },
  ],
};

export const DEFAULT_BUSINESS_TESTIMONIALS: BusinessTestimonialsContent = {
  is_visible: true,
  badge: 'Partner Stories',
  heading: 'What Our Partners Say',
  description: 'Hear directly from founders and teams scaling their digital products and campaigns with Source 365.',
};

export const DEFAULT_BUSINESS_FAQ: BusinessFaqContent = {
  is_visible: true,
  badge: 'Frequently Asked Questions',
  heading: 'Everything You Need to Know Before Scaling',
  description: 'Transparent answers regarding management, ad budget, and our scale protocols.',
};

export const DEFAULT_BUSINESS_CTA: BusinessCtaContent = {
  is_visible: true,
  badge: 'Ready to Scale?',
  heading: "Let's Scale Your Business Together",
  description: 'Partner with dedicated marketing managers who actively protect your ad budget and scale your revenue.',
  phone_label: '01408 185323',
  phone_href: 'tel:01408185323',
  website_label: 'www.source365.org',
  website_href: 'https://www.source365.org',
  primary_cta_label: 'Start Scaling on WhatsApp',
  primary_cta_href: 'https://wa.me/8801408185323?text=Hello%20Source%20365%2C%20let%27s%20scale%20my%20business%21',
  secondary_cta_label: 'Book Direct Consultation',
  secondary_cta_href: '/contact-us',
};
