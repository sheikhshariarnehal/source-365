import { MobileMenuGroup } from '@/components/shared/mobile-menu/MobileMenu';

export const mobileMenuData: MobileMenuGroup[] = [
  {
    id: 'services',
    title: 'IT Services',
    submenu: [
      { id: 'business-scale-up', label: 'Business Scale-Up Service', href: '/business-scale-up' },
      {
        id: 'business-setup-and-growth',
        label: 'Business Setup & Growth Service',
        href: '/services/business-setup-and-growth',
      },
      { id: 'ads-campaign', label: 'Ads Campaign Service', href: '/services/ads-campaign' },
      { id: 'web-dev', label: 'Web Development', href: '/services/web-development' },
      { id: 'app-dev', label: 'Mobile App Development', href: '/services/app-development' },
      { id: 'tracking', label: 'Server-Side Tracking', href: '/services/server-side-tracking' },
      { id: 'sqa', label: 'Software QA & Testing', href: '/services/sqa' },
      { id: 'seo', label: 'SEO & Search Visibility', href: '/services/seo' },
      { id: 'graphics', label: 'UI/UX & Brand Design', href: '/services/graphics-design' },
      { id: 'all-services', label: 'All IT Services Directory', href: '/services' },
    ],
  },
  {
    id: 'business-scale-up-nav',
    title: 'Business Scale-UP',
    submenu: [
      { id: 'scale-up-overview', label: 'Service Overview & Benefits', href: '/business-scale-up' },
      { id: 'scale-up-included', label: "What's Included", href: '/business-scale-up#whats-included' },
      { id: 'scale-up-pricing', label: 'Pricing Plans', href: '/business-scale-up#pricing-plans' },
    ],
  },
  {
    id: 'company',
    title: 'Company & Contact',
    submenu: [
      { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
      { id: 'about-us', label: 'About Source 365', href: '/about' },
      { id: 'faq', label: 'Frequently Asked Questions', href: '/faq' },
      { id: 'contact-us', label: 'Get in Touch', href: '/contact-us' },
      { id: 'terms', label: 'Terms & Conditions', href: '/terms-conditions' },
      { id: 'privacy', label: 'Privacy Policy', href: '/privacy-policy' },
    ],
  },
];
