export const CACHE_TAGS = {
  logos: 'logos',
  portfolio: 'portfolio',
  homeOverview: 'home-overview',
  whyUsMedia: 'why-us-media',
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
