// UI placeholder entries for the partner video testimonial carousel.
// Replace posterImage, videoUrl, and quotes with verified client assets when supplied (see PRODUCT.md).

export interface PartnerVideoTestimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  posterImage: string;
  videoUrl?: string;
  duration: string;
  headlineQuote: string;
  fullQuote: string;
  captionLead: string;
  captionHighlight: string;
}

export const partnerVideoTestimonials: PartnerVideoTestimonial[] = [
  {
    id: 1,
    name: 'Tanvir Hossain',
    role: 'Founder & Managing Director @ Apex Retail BD',
    company: 'Apex Retail BD',
    posterImage: '/images/testimonials/partner-1.png',
    duration: '0:48',
    headlineQuote: 'Source 365 rebuilt our storefront and Meta funnel end to end.',
    fullQuote:
      'From our custom Next.js storefront to targeted Boosting Service campaigns and daily Key Account Manager updates, they helped us turn ad spend into predictable inbound orders.',
    captionLead: 'The Source 365 team has been amazing',
    captionHighlight: 'to work with.',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'Head of Growth @ Nova Direct Commerce',
    company: 'Nova Direct Commerce',
    posterImage: '/images/testimonials/partner-2.png',
    duration: '1:05',
    headlineQuote: 'Server-Side Tracking fixed our attribution blind spots overnight.',
    fullQuote:
      'Enrolling in the Business Scale-UP Growth Program gave us structured competitor research, a monthly content calendar, and transparent 7, 15, and 30-day performance reports.',
    captionLead: 'Server-Side Tracking gave our team',
    captionHighlight: 'complete clarity.',
  },
  {
    id: 3,
    name: 'Rafiqul Islam',
    role: 'COO @ NextGen Logistics & Tech',
    company: 'NextGen Logistics & Tech',
    posterImage: '/images/testimonials/partner-3.png',
    duration: '0:54',
    headlineQuote: 'Source 365 feels less like a vendor and more like our own product team.',
    fullQuote:
      'Across web engineering, mobile app delivery, and thorough SQA testing, they challenged weak assumptions early and shipped a resilient platform we actually own.',
    captionLead: 'They feel less like a vendor and more',
    captionHighlight: 'like our own team.',
  },
  {
    id: 4,
    name: 'Nadia Karim',
    role: 'Founder @ Craftloom Dhaka',
    company: 'Craftloom Dhaka',
    posterImage: '/images/testimonials/partner-4.png',
    duration: '1:12',
    headlineQuote: 'Having one partner for IT Services and growth changed our trajectory.',
    fullQuote:
      'Instead of coordinating separate freelancers for WooCommerce, creatives, and campaign optimization, our dedicated Key Account Manager keeps every sprint aligned.',
    captionLead: 'One dedicated team aligned every sprint',
    captionHighlight: 'from site to scale.',
  },
];
