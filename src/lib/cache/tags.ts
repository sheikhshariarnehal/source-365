export const CACHE_TAGS = {
  logos: 'logos',
  portfolio: 'portfolio',
  homeHero: 'home-hero',
  homeServices: 'home-services',
  homeProcess: 'home-process',
  homeOverview: 'home-overview',
  homeWhyUs: 'home-why-us',
  whyUsMedia: 'why-us-media',
  homeAudit: 'home-audit',
  homeCta: 'home-cta',
  partnerStories: 'partner-stories',
  clientReviews: 'client-reviews',
  blogs: 'blogs',
  team: 'team',
  faqs: 'faqs',
  aboutSections: 'about-sections',
  settings: 'settings',
  tracking: 'tracking',
  customPages: 'custom-pages',
} as const;

export type CacheTagKey = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];
