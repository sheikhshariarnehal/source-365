import type {
  HomeAuditContent,
  HomeCtaContent,
  HomeHeroContent,
  HomeOverviewContent,
  HomeProcessContent,
  HomeServicesContent,
  HomeWhyUsContent,
  WhyUsMediaContent,
} from '@/lib/data/types';

export const DEFAULT_HOME_HERO: HomeHeroContent = {
  heading: 'Digital Agency for Custom Development & Performance Marketing',
  description:
    'We engineer high-impact web and mobile applications and execute ROI-driven marketing campaigns that turn traffic into measurable revenue.',
  primary_cta_label: 'Get Free Growth Consultation',
  primary_cta_href: '/contact-us',
  secondary_cta_label: 'Explore Our Services',
  secondary_cta_href: '/services',
  trust_badge_count: '365+',
  trust_title: 'Dedicated Growth Partnership',
  trust_subtitle: 'Assigned Key Account Managers & daily campaign monitoring.',
  trust_avatars: [
    '/images/avatars/avatar-1.jpg',
    '/images/avatars/avatar-2.jpg',
    '/images/avatars/avatar-3.jpg',
  ],
  show_ecosystem_diagram: true,
  ecosystem_svg_url: '',
  ecosystem_svg_alt: 'Source 365 Digital Ecosystem Animated Diagram',
  ecosystem_animation_enabled: true,
  ecosystem_orbits_enabled: true,
  ecosystem_card_float_enabled: true,
  ecosystem_cards: [
    { id: 'performance-marketing', title: 'Performance Marketing' },
    { id: 'web-development', title: 'Web Development' },
    { id: 'app-development', title: 'App Development' },
    { id: 'server-side-tracking', title: 'Server-Side Tracking' },
    { id: 'seo-optimization', title: 'SEO Optimization' },
    { id: 'email-marketing', title: 'Email Marketing' },
    { id: 'software-qa', title: 'Software QA (SQA)' },
    { id: 'ux-brand-design', title: 'UI/UX & Brand Design' },
  ],
  show_partner_marquee: true,
};

export const DEFAULT_HOME_SERVICES: HomeServicesContent = {
  badge: 'Source 365 Services',
  heading: 'Comprehensive IT services engineered for growth.',
  description:
    'From Facebook post boosting to full-stack software development and advanced server-side tracking, Source 365 provides the complete technology and marketing foundation your business needs to scale.',
  cta_label: 'View Full Services Breakdown',
  cta_href: '/services',
  items: [
    {
      id: 'svc-1',
      icon_type: 'shape',
      icon: 'ns-shape-19',
      title: 'Facebook Boosting Service',
      description:
        'Targeted audience reach, campaign optimization, and budget maximization to turn ad spend into profitable conversions.',
    },
    {
      id: 'svc-2',
      icon_type: 'shape',
      icon: 'ns-shape-25',
      title: 'Business Scale-UP Service',
      description:
        'Smart strategy, stronger presence, sustainable growth: content calendar, ads optimization, and dedicated Marketing Manager.',
    },
    {
      id: 'svc-3',
      icon_type: 'shape',
      icon: 'ns-shape-17',
      title: 'Custom Web Development',
      description:
        'High-speed, SEO-optimized, and responsive web applications built with cutting-edge modern engineering architectures.',
    },
    {
      id: 'svc-4',
      icon_type: 'shape',
      icon: 'ns-shape-34',
      title: 'Mobile App Development',
      description:
        'Tailored iOS and Android mobile solutions engineered for exceptional user engagement and business scalability.',
    },
    {
      id: 'svc-5',
      icon_type: 'svg',
      icon: 'local-seo',
      title: 'SEO & Search Optimization',
      description:
        'Comprehensive keyword strategies, technical SEO audits, and content architecture to dominate organic rankings.',
    },
    {
      id: 'svc-6',
      icon_type: 'shape',
      icon: 'ns-shape-9',
      title: 'Software Quality Assurance (SQA)',
      description:
        'Rigorous manual and automated testing protocols ensuring software stability, security, and flawless user experience.',
    },
    {
      id: 'svc-7',
      icon_type: 'svg',
      icon: 'analytics',
      title: 'Server-Side Tracking',
      description:
        'First-party data infrastructure and Server-Side Conversion API integration for impenetrable attribution and tracking accuracy.',
    },
    {
      id: 'svc-8',
      icon_type: 'shape',
      icon: 'ns-shape-15',
      title: 'Creative Graphics Design',
      description:
        'Striking brand assets, marketing creatives, advertising collateral, and social media visual identities that convert.',
    },
  ],
};

export const DEFAULT_HOME_PROCESS: HomeProcessContent = {
  heading: 'Our Growth Process',
  steps: [
    {
      id: 'step-1',
      step_number: '01',
      title: 'Business Analysis',
      description:
        'Deep-dive audit of your business model, market landscape, competitors, and current digital funnel to uncover concrete growth gaps.',
      deliverable: 'Audit & opportunity map',
      handoff: 'Unlocks Build Strategy',
      icon: 'search-check',
    },
    {
      id: 'step-2',
      step_number: '02',
      title: 'Build Strategy',
      description:
        'Custom growth roadmap combining market research, funnel architecture, content guidelines, and Server-Side Tracking blueprints.',
      deliverable: 'Funnel & tracking blueprint',
      handoff: 'Unlocks Execution',
      icon: 'compass',
    },
    {
      id: 'step-3',
      step_number: '03',
      title: 'Execution',
      description:
        'End-to-end delivery across custom web and app development, creative production, SQA testing, and targeted ad campaigns.',
      deliverable: 'Engineering & campaign launch',
      handoff: 'Unlocks Monitoring & Scale',
      icon: 'rocket',
    },
    {
      id: 'step-4',
      step_number: '04',
      title: 'Monitoring & Scale',
      description:
        'Daily campaign oversight by a dedicated Key Account Manager, with 7, 15, and 30-day performance reports to scale winning channels.',
      deliverable: 'Daily updates & 7/15/30-day reports',
      handoff: 'Compounds every 7 / 15 / 30 days',
      icon: 'trending-up',
    },
  ],
};

export const DEFAULT_HOME_OVERVIEW: HomeOverviewContent = {
  heading: 'From vision to reality — we build what your business needs to grow',
  description:
    'We combine strategic engineering, human-centered design, and performance-driven marketing to turn ambitious ideas into scalable market realities.',
  cta_label: 'Explore our story',
  cta_href: '/about',
  photo_url: '/images/home-page-1/partner-meeting.jpg',
  stats: [
    {
      value: '70',
      suffix: '+',
      label: 'Enterprise & Global Partners',
      sublabel: 'Collaborating across 12 industries',
    },
    {
      value: '6',
      suffix: '+',
      label: 'Years of Proven Experience',
      sublabel: 'Delivering end-to-end digital mastery',
    },
    {
      value: '12',
      suffix: '+',
      label: 'Industry & Design Awards',
      sublabel: 'Recognized for technical excellence',
    },
  ],
  trustpilot: {
    rating: '4.7',
    out_of: '5.0',
    qualifier: 'Based on verified reviews',
  },
};

export const DEFAULT_HOME_WHY_US: HomeWhyUsContent = {
  badge: 'Our Competitive Edge',
  heading: 'Why Source 365?',
  description:
    "We don't just manage campaigns; we engineer your complete digital growth ecosystem with full accountability.",
  cta_label: 'Speak with our Growth Specialists',
  cta_href: '/contact-us',
  features: [
    {
      id: 'why-1',
      icon_type: 'shape',
      icon: 'ns-shape-15',
      title: 'A to Z Digital Solutions',
      description:
        'Zero vendor fragmentation. We unify ad marketing, software engineering, tracking, and creative design.',
      side: 'left',
    },
    {
      id: 'why-2',
      icon_type: 'shape',
      icon: 'ns-shape-24',
      title: 'Precision Server-Side Tracking',
      description:
        'We build robust server-side analytics ensuring 100% accurate conversion tracking and optimal ad delivery.',
      side: 'left',
    },
    {
      id: 'why-3',
      icon_type: 'shape',
      icon: 'ns-shape-9',
      title: 'Data-Driven Facebook Boosting',
      description:
        'Target high-intent audiences and maximize return on ad spend with continuous daily campaign adjustments.',
      side: 'left',
    },
    {
      id: 'why-4',
      icon_type: 'shape',
      icon: 'ns-shape-7',
      title: 'Dedicated Account Manager',
      description: 'Your assigned Key Account Manager provides daily communication and strategic oversight.',
      side: 'right',
    },
    {
      id: 'why-5',
      icon_type: 'shape',
      icon: 'ns-shape-34',
      title: '7, 15 & 30-Day Reporting',
      description:
        'Clear, transparent multi-interval performance reporting keeping you informed at every growth milestone.',
      side: 'right',
    },
    {
      id: 'why-6',
      icon_type: 'shape',
      icon: 'ns-shape-36',
      title: 'Commercial Business Scaling',
      description:
        'From enterprise partnerships to digital asset solutions, we help entrepreneurs build sustainable revenue.',
      side: 'right',
    },
  ],
};

export const DEFAULT_WHY_US_MEDIA: WhyUsMediaContent = {
  media_type: 'image',
  media_url: '/images/ns-img-293.png',
  poster_url: '/images/ns-img-293.png',
  alt_text: 'Source 365 performance dashboard',
};

export const DEFAULT_HOME_AUDIT: HomeAuditContent = {
  heading: 'Get a personalized digital audit & scaling plan',
  description:
    'We analyze your ad accounts, funnel architecture, and conversion tracking to show you exactly how Source 365 can eliminate wasted spend and accelerate customer acquisition — 100% free before you commit.',
  checklist: [
    {
      id: 'aud-1',
      title: 'Competitor & Market Intelligence:',
      description: 'Benchmarking your ad strategies against industry leaders to uncover winning traffic angles.',
    },
    {
      id: 'aud-2',
      title: 'Funnel & Tracking Health Check:',
      description: 'Pinpointing conversion leaks, tracking discrepancies, and pixel fidelity across your funnel.',
    },
    {
      id: 'aud-3',
      title: 'Custom 30-Day Growth Roadmap:',
      description:
        'A step-by-step sprint plan with realistic ROI milestones, creative guidelines, and budget allocation.',
    },
  ],
  cta_label: 'Claim Your Free Digital Audit',
  cta_href: '/contact-us',
  phone_label: 'Direct: 01931-623820',
  phone_href: 'tel:01931623820',
  image_url: '/images/audit/adit_01.png',
  image_alt: 'Source 365 personalized digital audit and growth strategy illustration',
};

export const DEFAULT_HOME_CTA: HomeCtaContent = {
  heading: 'Ready to scale with one accountable team?',
  description:
    'Talk to our team about IT Services, our Boosting Service, or a full Growth Program with a dedicated Key Account Manager.',
  primary_cta_label: 'Book a Free Consultation',
  primary_cta_href: '/contact-us',
  secondary_cta_label: 'Chat on WhatsApp',
  secondary_cta_href:
    'https://wa.me/8801931623820?text=Hello%20Source%20365%2C%20I%20would%20like%20to%20schedule%20a%20consultation',
  secondary_open_new_tab: true,
};
