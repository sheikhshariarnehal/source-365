// Structured sample portfolio entries for Source 365.
// Replace images, live URLs, and project copy with verified client engagements as they become available (see PRODUCT.md).

export type PortfolioCategoryId =
  | 'all'
  | 'web-development'
  | 'business-scale-up'
  | 'mobile-app-sqa'
  | 'brand-graphics';

export type WebStackId = 'all' | 'wordpress' | 'nextjs' | 'mern';

export interface ProcessPhaseStep {
  phase: '01' | '02' | '03' | '04';
  title: 'Business Analysis' | 'Build Strategy' | 'Execution' | 'Monitoring & Scale';
  summary: string;
  output: string;
}

export interface PortfolioGalleryFrame {
  src: string;
  caption: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  clientType: string;
  category: Exclude<PortfolioCategoryId, 'all'>;
  categoryLabel: string;
  webStack?: Exclude<WebStackId, 'all'>;
  webStackLabel?: string;
  summary: string;
  image: string;
  gallery: PortfolioGalleryFrame[];
  deliverables: string[];
  tags: string[];
  liveUrl?: string;
  featured?: boolean;
  highlight: string;
  steps: [ProcessPhaseStep, ProcessPhaseStep, ProcessPhaseStep, ProcessPhaseStep];
}

export const portfolioCategories: ReadonlyArray<{
  id: PortfolioCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'all',
    label: 'All Work',
    shortLabel: 'All',
    description: 'Complete cross-disciplinary engagements spanning engineering, growth, and design.',
  },
  {
    id: 'web-development',
    label: 'Web Development',
    shortLabel: 'Web Dev',
    description: 'WordPress & WooCommerce storefronts, modern Next.js applications, and custom MERN dashboards.',
  },
  {
    id: 'business-scale-up',
    label: 'Business Scale-UP & Marketing',
    shortLabel: 'Scale-UP & B2B',
    description: 'Full-funnel Growth Programs, Server-Side Tracking, Boosting Service, and technical SEO.',
  },
  {
    id: 'mobile-app-sqa',
    label: 'Mobile App & SQA',
    shortLabel: 'App & SQA',
    description: 'Mobile application engineering paired with automated software quality assurance.',
  },
  {
    id: 'brand-graphics',
    label: 'Brand & Graphics Design',
    shortLabel: 'Brand & Design',
    description: 'Visual identity systems, packaging collateral, and conversion-focused campaign creatives.',
  },
];

export const webStackFilters: ReadonlyArray<{
  id: WebStackId;
  label: string;
}> = [
  { id: 'all', label: 'All Web Stacks' },
  { id: 'wordpress', label: 'WordPress & WooCommerce' },
  { id: 'nextjs', label: 'Next.js & React' },
  { id: 'mern', label: 'Full-Stack MERN' },
];

export const portfolioProjects: PortfolioProject[] = [
  // ========================
  // 1. WEB DEVELOPMENT (9 migrated from showcase-data.ts)
  // ========================
  {
    slug: 'wp-luxemart',
    title: 'LuxeMart — WooCommerce Apparel & Lifestyle Storefront',
    clientType: 'D2C Apparel & Retail',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'wordpress',
    webStackLabel: 'WordPress & WooCommerce',
    summary:
      'Conversion-focused WooCommerce fashion storefront with instant AJAX catalog search, multi-currency support, local bKash & SSLCommerz checkout, and mobile-first speed optimization.',
    image: '/images/portfolio/web-ecommerce.png',
    gallery: [
      { src: '/images/portfolio/web-ecommerce.png', caption: 'Desktop storefront & mobile checkout experience' },
      { src: '/images/ns-img-293.png', caption: 'Store analytics & checkout funnel monitoring' },
      { src: '/images/portfolio/growth-scaleup.png', caption: 'Server-Side Tracking & Meta CAPI purchase events' },
    ],
    deliverables: ['Custom WooCommerce Theme', 'bKash & SSLCommerz Checkout', 'AJAX Search & Filters', 'Speed Hardening'],
    tags: ['WordPress', 'WooCommerce', 'bKash / SSLCommerz', 'Mobile-First'],
    liveUrl: 'https://luxemart-demo.source365.org',
    featured: true,
    highlight: 'WooCommerce & Local Checkout',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Audited the existing F-commerce order workflow and mapped checkout friction points for mobile shoppers across Dhaka and nationwide COD deliveries.',
        output: 'Catalog taxonomy & checkout gap map',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Architected a lean custom WooCommerce storefront paired with instant AJAX filtering, single-page checkout, and local payment gateway hooks.',
        output: 'Storefront IA & checkout wireframe blueprint',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Engineered custom theme templates without bloated page builders, integrated bKash and SSLCommerz, and validated cross-device checkout paths via SQA.',
        output: 'Production WooCommerce store & QA sign-off',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Connected Server-Side Tracking purchase events and handed store admins an easy catalog workflow backed by scheduled speed and uptime reviews.',
        output: 'Event verification & ongoing speed cadence',
      },
    ],
  },
  {
    slug: 'next-saasify',
    title: 'SaaSify — Modern Next.js Analytics & Workflow Platform',
    clientType: 'B2B Software & SaaS',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'nextjs',
    webStackLabel: 'Next.js & React',
    summary:
      'High-speed Next.js App Router marketing site and interactive product showcase featuring server-side rendering, light/dark themes, and modular landing pages built for technical buyers.',
    image: '/images/portfolio/web-nextjs.png',
    gallery: [
      { src: '/images/portfolio/web-nextjs.png', caption: 'Hero showcase & interactive product preview UI' },
      { src: '/images/portfolio/web-mern.png', caption: 'Companion application workspace layout' },
      { src: '/images/ns-img-293.png', caption: 'Core Web Vitals & conversion telemetry view' },
    ],
    deliverables: ['Next.js App Router Architecture', 'Design System & Dark Mode', 'Technical SEO Schema', 'CMS Integration'],
    tags: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://saasify-demo.source365.org',
    featured: true,
    highlight: 'Next.js App Router & SSR',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Reviewed buyer evaluation journeys and identified slow legacy marketing pages that caused drop-offs before product demo requests.',
        output: 'Buyer journey & Core Web Vitals audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Planned a component-driven Next.js App Router architecture with static/SSR hybrid routes and a reusable Tailwind CSS token system.',
        output: 'Component architecture & route specification',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Built responsive pages with TypeScript, accessible navigation, structured metadata, and smooth theme switching across desktop and mobile.',
        output: 'Deployed Next.js platform & component kit',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Set up event tracking on demo forms and structured the repository so marketing teams can publish new feature pages rapidly.',
        output: 'Analytics pipeline & release documentation',
      },
    ],
  },
  {
    slug: 'mern-cloudops',
    title: 'CloudOps — Multi-Tenant CRM & Operations Dashboard',
    clientType: 'B2B Enterprise Operations',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'mern',
    webStackLabel: 'Full-Stack MERN',
    summary:
      'Centralized MERN business management portal with granular role-based access control (RBAC), pipeline stages, live reporting widgets, and automated client billing workflows.',
    image: '/images/portfolio/web-mern.png',
    gallery: [
      { src: '/images/portfolio/web-mern.png', caption: 'Multi-tenant CRM table & pipeline analytics dashboard' },
      { src: '/images/ns-img-293.png', caption: 'Executive KPI summary & billing status view' },
      { src: '/images/ns-img-381.jpg', caption: 'Real-time operational telemetry screen' },
    ],
    deliverables: ['Full-Stack MERN Portal', 'JWT & RBAC Security', 'Sales Pipeline Views', 'Automated Invoicing'],
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'RBAC'],
    liveUrl: 'https://cloudops-demo.source365.org',
    featured: true,
    highlight: 'Role-Based MERN Architecture',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Mapped spreadsheet-heavy sales and invoicing workflows across departments to isolate bottlenecks and permission risks.',
        output: 'Workflow audit & role permission matrix',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Designed a normalized MongoDB schema, REST API contract, and clean operator UI prioritizing scanability for daily account teams.',
        output: 'Database schema & API contract',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Implemented JWT auth with granular RBAC, interactive pipeline boards, filterable tables, and automated PDF billing exports.',
        output: 'Production MERN dashboard & QA suite',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Added audit logs, query indexing for high record volumes, and structured onboarding docs for internal operations staff.',
        output: 'Indexed production database & admin runbook',
      },
    ],
  },
  {
    slug: 'wp-apexcorp',
    title: 'ApexCorp — Corporate Enterprise & Industrial Web Portal',
    clientType: 'B2B Industrial Group',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'wordpress',
    webStackLabel: 'WordPress & WooCommerce',
    summary:
      'Bespoke Gutenberg block WordPress architecture for a multi-division industrial enterprise featuring department directories, compliance downloads, and B2B inquiry routing.',
    image: '/images/ns-img-382.jpg',
    gallery: [
      { src: '/images/ns-img-382.jpg', caption: 'Enterprise infrastructure & division overview' },
      { src: '/images/portfolio/web-mern.png', caption: 'Structured B2B inquiry & directory layout' },
    ],
    deliverables: ['Custom Gutenberg Blocks', 'Department Directory', 'Technical SEO Structure', 'B2B Inquiry Routing'],
    tags: ['WordPress', 'Custom Gutenberg', 'B2B Portal', 'Technical SEO'],
    liveUrl: 'https://apexcorp-demo.source365.org',
    highlight: 'Custom Gutenberg Block System',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary: 'Cataloged product divisions, distributor inquiry paths, and technical datasheet requirements.',
        output: 'Content inventory & B2B buyer map',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary: 'Specified custom WordPress block templates so corporate editors maintain consistent typography without code.',
        output: 'Block library specification & sitemap',
      },
      {
        phase: '03',
        title: 'Execution',
        summary: 'Engineered custom Gutenberg blocks, multi-department lead routing, and clean semantic HTML for search crawling.',
        output: 'Production corporate portal',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary: 'Configured automated backups, security hardening, and editor onboarding documentation.',
        output: 'Hardened deployment & CMS guide',
      },
    ],
  },
  {
    slug: 'wp-epicbites',
    title: 'EpicBites — Restaurant Ordering & Table Reservation Site',
    clientType: 'Hospitality & Food Delivery',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'wordpress',
    webStackLabel: 'WordPress & WooCommerce',
    summary:
      'Mobile-first culinary storefront with live digital menus, table reservation scheduling, takeaway checkout, and instant WhatsApp order confirmation.',
    image: '/images/portfolio/web-ecommerce.png',
    gallery: [
      { src: '/images/portfolio/web-ecommerce.png', caption: 'Responsive ordering storefront & menu presentation' },
      { src: '/images/portfolio/mobile-app.png', caption: 'Mobile-first order flow & confirmation view' },
    ],
    deliverables: ['Digital Menu System', 'Table Reservations', 'WhatsApp Order Flow', 'Mobile Checkout'],
    tags: ['WordPress', 'WooCommerce', 'Table Booking', 'WhatsApp Flow'],
    liveUrl: 'https://epicbites-demo.source365.org',
    highlight: 'Direct Ordering & Reservations',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary: 'Analyzed peak-hour phone order drop-offs and high commission dependency on third-party delivery apps.',
        output: 'Direct-ordering opportunity audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary: 'Structured a thumb-friendly mobile menu with quick add-ons, table booking slots, and WhatsApp dispatch.',
        output: 'Mobile ordering flow & menu architecture',
      },
      {
        phase: '03',
        title: 'Execution',
        summary: 'Built WooCommerce takeaway ordering, reservation confirmation hooks, and lightweight image optimization.',
        output: 'Live restaurant web platform',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary: 'Paired launch with local search schema and tracked repeat direct-order conversions.',
        output: 'Local SEO setup & order tracking',
      },
    ],
  },
  {
    slug: 'next-pulseagency',
    title: 'PulseAgency — Interactive Creative Studio Platform',
    clientType: 'Creative & Media Studio',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'nextjs',
    webStackLabel: 'Next.js & React',
    summary:
      'Editorial studio showcase engineered with Next.js, smooth motion choreography, headless markdown publishing, and crisp responsive case study layouts.',
    image: '/images/portfolio/web-nextjs.png',
    gallery: [
      { src: '/images/portfolio/web-nextjs.png', caption: 'Studio landing architecture & motion staging' },
      { src: '/images/portfolio/brand-identity.png', caption: 'Case study art direction & editorial presentation' },
    ],
    deliverables: ['Next.js Frontend', 'Motion Choreography', 'Headless Markdown CMS', 'Case Study Templates'],
    tags: ['Next.js', 'React', 'GSAP', 'Headless CMS'],
    liveUrl: 'https://pulseagency-demo.source365.org',
    highlight: 'Editorial Motion & Headless CMS',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary: 'Reviewed portfolio presentation gaps and slow asset loading on mobile connections.',
        output: 'Performance & visual hierarchy audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary: 'Designed an asset-first editorial layout backed by lightweight markdown collections and responsive image sizing.',
        output: 'Editorial grid & content schema',
      },
      {
        phase: '03',
        title: 'Execution',
        summary: 'Developed modular case-study routes with clean transitions and accessible keyboard navigation.',
        output: 'Production Next.js studio website',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary: 'Established a repeatable content publishing workflow for new studio launches.',
        output: 'Publishing guide & CWV verification',
      },
    ],
  },
  {
    slug: 'next-finflow',
    title: 'FinFlow — FinTech & Digital Advisory Web Portal',
    clientType: 'Financial Services & B2B',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'nextjs',
    webStackLabel: 'Next.js & React',
    summary:
      'Trust-first financial technology web platform featuring interactive calculators, clear service breakdowns, strict TypeScript validation, and fast server-rendered pages.',
    image: '/images/ns-img-381.jpg',
    gallery: [
      { src: '/images/ns-img-381.jpg', caption: 'Financial metrics interface & live calculator view' },
      { src: '/images/portfolio/web-nextjs.png', caption: 'Clean institutional landing layout' },
    ],
    deliverables: ['Next.js Web Portal', 'Interactive Calculators', 'TypeScript Validation', 'Security Headers'],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FinTech UX'],
    liveUrl: 'https://finflow-demo.source365.org',
    highlight: 'Interactive FinTech Calculators',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary: 'Evaluated prospect questions during financial onboarding to turn dense fee tables into interactive estimators.',
        output: 'Prospect friction & UX audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary: 'Planned clear typography, tabular numerals, and modular calculator components built in strict TypeScript.',
        output: 'Calculator spec & trust-UI wireframes',
      },
      {
        phase: '03',
        title: 'Execution',
        summary: 'Built accessible interactive tools, validated form submissions, and verified contrast across light and dark modes.',
        output: 'Deployed FinTech web portal',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary: 'Configured conversion event tracking on consultation triggers and documented component extensions.',
        output: 'Conversion events & maintenance handoff',
      },
    ],
  },
  {
    slug: 'mern-taskflow',
    title: 'TaskFlow — Real-Time Sprint & Team Collaboration Suite',
    clientType: 'B2B Productivity SaaS',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'mern',
    webStackLabel: 'Full-Stack MERN',
    summary:
      'Full-stack agile workspace featuring Kanban task boards, live presence updates via Socket.io, team activity timelines, and MongoDB aggregation reporting.',
    image: '/images/portfolio/web-mern.png',
    gallery: [
      { src: '/images/portfolio/web-mern.png', caption: 'Sprint workspace & team task pipeline UI' },
      { src: '/images/ns-img-382.jpg', caption: 'Backend infrastructure & real-time event sync' },
    ],
    deliverables: ['MERN Application', 'Socket.io Real-Time Sync', 'Kanban Workflow Board', 'REST API Suite'],
    tags: ['MERN Stack', 'Socket.io', 'Kanban', 'REST API'],
    liveUrl: 'https://taskflow-demo.source365.org',
    highlight: 'Real-Time Socket.io Sync',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary: 'Interviewed distributed delivery teams to eliminate status-update lag between task edits and sprint reports.',
        output: 'Collaboration requirements & event map',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary: 'Designed optimistic UI updates backed by Socket.io room events and MongoDB aggregation pipelines.',
        output: 'Real-time architecture & state contract',
      },
      {
        phase: '03',
        title: 'Execution',
        summary: 'Engineered drag-and-drop boards, live collaborator indicators, and workspace audit logs.',
        output: 'Production MERN sprint platform',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary: 'Stress-tested concurrent room connections and added automated API health monitoring.',
        output: 'Load verification & API observability',
      },
    ],
  },
  {
    slug: 'mern-medcare',
    title: 'MedCare — Clinic & Patient Portal Management System',
    clientType: 'Healthcare & Clinics',
    category: 'web-development',
    categoryLabel: 'Web Development',
    webStack: 'mern',
    webStackLabel: 'Full-Stack MERN',
    summary:
      'End-to-end clinic operations platform supporting doctor slot scheduling, patient visit histories, structured digital prescriptions, and automated appointment reminders.',
    image: '/images/ns-img-293.png',
    gallery: [
      { src: '/images/ns-img-293.png', caption: 'Appointment scheduling & clinic operations view' },
      { src: '/images/portfolio/web-mern.png', caption: 'Structured patient records & admin controls' },
    ],
    deliverables: ['Patient Booking Portal', 'Doctor Schedule Manager', 'Digital Prescriptions', 'SMS Alerts'],
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://medcare-demo.source365.org',
    highlight: 'Clinic Operations & Booking',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary: 'Shadowed front-desk appointment booking and manual paper record lookup to define digital clinic roles.',
        output: 'Clinic workflow & role requirements',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary: 'Structured separate views for receptionists, doctors, and patients with encrypted data transport.',
        output: 'Multi-role UX flow & data model',
      },
      {
        phase: '03',
        title: 'Execution',
        summary: 'Built slot booking, prescription templates, role permissions, and appointment SMS notification hooks.',
        output: 'Deployed clinic management platform',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary: 'Verified scheduling edge cases under SQA and enabled ongoing feature iterations.',
        output: 'SQA verification & rollout checklist',
      },
    ],
  },

  // ========================
  // 2. BUSINESS SCALE-UP & MARKETING (3 B2B / E-Commerce Growth Engagements)
  // ========================
  {
    slug: 'scaleup-dhaka-apparel',
    title: 'Dhaka Apparel Direct — Business Scale-UP & Server-Side Tracking',
    clientType: 'E-Commerce & F-Commerce Brand',
    category: 'business-scale-up',
    categoryLabel: 'Business Scale-UP & Marketing',
    summary:
      'Full Business Scale-UP Growth Program unifying Server-Side Tracking (Meta CAPI + GA4), competitor intelligence, monthly content calendars, and daily Key Account Manager campaign oversight.',
    image: '/images/portfolio/growth-scaleup.png',
    gallery: [
      { src: '/images/portfolio/growth-scaleup.png', caption: 'Server-Side Tracking & conversion funnel reporting' },
      { src: '/images/portfolio/web-ecommerce.png', caption: 'Landing page & checkout conversion alignment' },
      { src: '/images/home-page-1/partner-meeting.jpg', caption: '7, 15 & 30-day Key Account Manager review sessions' },
    ],
    deliverables: [
      'Business Scale-UP Growth Program',
      'Server-Side Tracking (Meta CAPI)',
      'Monthly Content Calendar',
      'Dedicated Key Account Manager',
    ],
    tags: ['Growth Program', 'Server-Side Tracking', 'Meta CAPI', 'Boosting Service'],
    featured: true,
    highlight: 'Server-Side Tracking & KAM',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Audited ad accounts, pixel event loss across iOS browsers, and competitor creative angles across the Bangladesh apparel category.',
        output: 'Ad account, funnel & attribution audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Built a monthly content calendar, audience segmentation matrix, funnel guidelines, and a Server-Side Tracking implementation plan.',
        output: 'Monthly marketing plan & CAPI blueprint',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Deployed server-side conversion containers, launched structured Boosting Service and retargeting funnels, and aligned creative hooks.',
        output: 'Verified CAPI events & live campaign structure',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Assigned a dedicated Key Account Manager delivering daily campaign updates and structured 7, 15, and 30-day performance reports.',
        output: 'Daily updates & 7/15/30-day reporting cadence',
      },
    ],
  },
  {
    slug: 'scaleup-b2b-industrial',
    title: 'Savar Industrial Supply — B2B Lead Funnel & Technical SEO',
    clientType: 'B2B Manufacturing & Distribution',
    category: 'business-scale-up',
    categoryLabel: 'Business Scale-UP & Marketing',
    summary:
      'Structured B2B acquisition program combining technical SEO restructuring, high-intent service landing pages, WhatsApp & hotline lead routing, and Server-Side Tracking attribution.',
    image: '/images/home-page-1/partner-meeting.jpg',
    gallery: [
      { src: '/images/home-page-1/partner-meeting.jpg', caption: 'B2B strategy alignment & quarterly roadmap review' },
      { src: '/images/portfolio/growth-scaleup.png', caption: 'Lead attribution & search performance tracking' },
    ],
    deliverables: ['Technical SEO Overhaul', 'B2B Funnel Design', 'Server-Side Lead Tracking', 'Competitor Research'],
    tags: ['B2B Growth', 'SEO', 'Funnel Design', 'Server-Side Tracking'],
    highlight: 'B2B Search & Lead Attribution',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Mapped B2B procurement search queries and audited crawl errors, thin category pages, and untracked inquiry calls.',
        output: 'Technical SEO & keyword gap audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Designed an industry-specific landing page hierarchy paired with clean schema markup and direct WhatsApp/form lead paths.',
        output: 'B2B content & funnel blueprint',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Implemented on-page SEO architecture, server-side form/call event tracking, and targeted B2B awareness campaigns.',
        output: 'Indexed B2B pages & lead tracking setup',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Reviewed lead quality with the sales desk across 15 and 30-day intervals to refine keyword targeting and ad spend.',
        output: 'Bi-weekly & monthly B2B performance reviews',
      },
    ],
  },
  {
    slug: 'scaleup-fcommerce-retail',
    title: 'Urban Craft BD — F-Commerce Boosting & Funnel Modernization',
    clientType: 'Lifestyle & Home Decor Retail',
    category: 'business-scale-up',
    categoryLabel: 'Business Scale-UP & Marketing',
    summary:
      'End-to-end Facebook Boosting Service paired with structured content guidelines, audience refinement, and daily campaign optimization to replace ad-hoc boosting.',
    image: '/images/portfolio/growth-scaleup.png',
    gallery: [
      { src: '/images/portfolio/growth-scaleup.png', caption: 'Audience funnel & campaign pacing overview' },
      { src: '/images/portfolio/brand-identity.png', caption: 'Aligned campaign creative & visual direction' },
    ],
    deliverables: ['Boosting Service Management', 'Audience Segmentation', 'Content Guidelines', 'Daily Campaign Updates'],
    tags: ['Boosting Service', 'Growth Program', 'Content Calendar', 'Key Account Manager'],
    highlight: 'Structured Facebook Boosting',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Reviewed prior unsegmented post boosts to identify overlapping audiences and creative fatigue.',
        output: 'Historical campaign & audience audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Created a structured monthly content calendar, offer hooks, and clean audience tiers for cold and retargeted buyers.',
        output: 'Content calendar & audience tier plan',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Rolled out structured Facebook Boosting Service campaigns with crisp product visuals and clear inbox/checkout CTAs.',
        output: 'Structured active campaign suite',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Delivered daily pacing updates via WhatsApp and 7/15/30-day reporting to shift budget toward top-performing creatives.',
        output: 'Daily oversight & creative scaling loop',
      },
    ],
  },

  // ========================
  // 3. MOBILE APP & SQA (2 Engineering & Quality Engagements)
  // ========================
  {
    slug: 'app-parceltrack',
    title: 'ParcelTrack BD — Merchant & Rider Logistics Mobile App',
    clientType: 'Logistics & Courier Operations',
    category: 'mobile-app-sqa',
    categoryLabel: 'Mobile App & SQA',
    summary:
      'Companion mobile application enabling e-commerce merchants and delivery riders to book pickups, scan parcels, monitor live dispatch status, and reconcile COD collections.',
    image: '/images/portfolio/mobile-app.png',
    gallery: [
      { src: '/images/portfolio/mobile-app.png', caption: 'Live delivery map & merchant order management screens' },
      { src: '/images/portfolio/web-mern.png', caption: 'Companion dispatcher web operations console' },
    ],
    deliverables: ['Mobile App Engineering', 'Live Parcel Status Flow', 'COD Reconciliation Views', 'Device SQA Matrix'],
    tags: ['App Development', 'Logistics UX', 'REST APIs', 'SQA Tested'],
    featured: true,
    highlight: 'Merchant & Rider Mobile Suite',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Mapped field rider workflows on low-bandwidth mobile networks alongside merchant pickup and COD settlement pain points.',
        output: 'Field workflow & connectivity audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Designed offline-resilient screens with thumb-reachable scan/status actions and clear real-time order states.',
        output: 'Mobile UX prototype & API sync spec',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Engineered the mobile screens, API integrations, push status notifications, and cross-device Android/iOS QA validation.',
        output: 'Production mobile app & test suite',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Established staged release checklists, crash telemetry, and sprint cycles for merchant feature requests.',
        output: 'Release checklist & ongoing sprint support',
      },
    ],
  },
  {
    slug: 'sqa-finledger',
    title: 'FinLedger Portal — End-to-End SQA & Release Hardening',
    clientType: 'B2B Financial Software',
    category: 'mobile-app-sqa',
    categoryLabel: 'Mobile App & SQA',
    summary:
      'Comprehensive Software Quality Assurance engagement covering automated regression suites, cross-browser & mobile viewport testing, API boundary validation, and release gating.',
    image: '/images/ns-img-382.jpg',
    gallery: [
      { src: '/images/ns-img-382.jpg', caption: 'Automated test infrastructure & CI release checks' },
      { src: '/images/portfolio/mobile-app.png', caption: 'Multi-device mobile & responsive verification' },
    ],
    deliverables: ['Regression Test Plan', 'Automated E2E Checks', 'API & Edge-Case QA', 'Release Sign-Off Reports'],
    tags: ['SQA', 'Playwright', 'Cross-Browser QA', 'API Testing'],
    highlight: 'Automated QA & Release Gating',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Cataloged recurring production regressions across checkout, authentication, and reporting modules.',
        output: 'Defect taxonomy & critical path inventory',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Structured a risk-prioritized test matrix covering desktop, mobile web, and API error-handling paths.',
        output: 'QA test plan & automation roadmap',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Authored end-to-end regression checks, ran exploratory usability passes, and verified defect fixes with engineers.',
        output: 'Automated regression suite & bug reports',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Integrated pre-release verification checklists into every deployment sprint to maintain release stability.',
        output: 'Continuous QA sign-off cadence',
      },
    ],
  },

  // ========================
  // 4. BRAND & GRAPHICS DESIGN (2 Visual & Campaign Design Systems)
  // ========================
  {
    slug: 'brand-craftloom',
    title: 'Craftloom Dhaka — Complete D2C Brand Identity & Packaging',
    clientType: 'D2C Lifestyle & Artisanal Retail',
    category: 'brand-graphics',
    categoryLabel: 'Brand & Graphics Design',
    summary:
      'Cohesive visual identity system spanning logo mark refinement, matte retail packaging, typography & color guidelines, and high-clarity social launch collateral.',
    image: '/images/portfolio/brand-identity.png',
    gallery: [
      { src: '/images/portfolio/brand-identity.png', caption: 'Packaging system, stationery & typography guidelines' },
      { src: '/images/portfolio/web-ecommerce.png', caption: 'Digital storefront visual language alignment' },
    ],
    deliverables: ['Brand Identity System', 'Packaging Design', 'Typography & Color Guide', 'Social Campaign Kit'],
    tags: ['Graphics Design', 'Brand Identity', 'Packaging', 'Social Kit'],
    featured: true,
    highlight: 'Identity, Packaging & Social Kit',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Benchmarked local and regional D2C lifestyle competitors to carve out a tactile, unmistakable shelf and social presence.',
        output: 'Visual positioning & competitor audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Defined the typography hierarchy, tactile color palette, packaging print specs, and reusable social layout rules.',
        output: 'Brand direction & packaging dielines',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Delivered print-ready packaging files, logo lockups, stationery assets, and launch campaign templates.',
        output: 'Complete brand & print asset library',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Equipped the internal team with editable campaign templates and brand guidelines for seasonal drops.',
        output: 'Brand handbook & seasonal template kit',
      },
    ],
  },
  {
    slug: 'brand-novacafe',
    title: 'Nova Roasters — Omnichannel Ad Creative & Campaign System',
    clientType: 'F&B Consumer Brand',
    category: 'brand-graphics',
    categoryLabel: 'Brand & Graphics Design',
    summary:
      'Modular ad creative and social communication system built for rapid A/B campaign testing across Facebook, Instagram Reels covers, and in-store promotional collateral.',
    image: '/images/portfolio/brand-identity.png',
    gallery: [
      { src: '/images/portfolio/brand-identity.png', caption: 'Modular campaign layout system & print assets' },
      { src: '/images/portfolio/growth-scaleup.png', caption: 'Performance-tested ad creative variants' },
    ],
    deliverables: ['Social Ad Creative Kit', 'Campaign Art Direction', 'Print & Menu Collateral', 'Design Templates'],
    tags: ['Graphics Design', 'Ad Creatives', 'Social Media', 'Art Direction'],
    highlight: 'Performance-Ready Ad Creatives',
    steps: [
      {
        phase: '01',
        title: 'Business Analysis',
        summary:
          'Evaluated inconsistent ad visuals across seasonal promos to standardize product hierarchy and offer legibility.',
        output: 'Creative consistency & feed audit',
      },
      {
        phase: '02',
        title: 'Build Strategy',
        summary:
          'Built a modular visual grid supporting static posts, carousels, and vertical video covers with clear visual hooks.',
        output: 'Modular ad system wireframe & style rules',
      },
      {
        phase: '03',
        title: 'Execution',
        summary:
          'Produced campaign launch sets, product highlight cards, and print collateral aligned with social ads.',
        output: 'Full omnichannel creative package',
      },
      {
        phase: '04',
        title: 'Monitoring & Scale',
        summary:
          'Iterated monthly creative batches alongside performance marketing feedback to keep engagement fresh.',
        output: 'Monthly creative refresh workflow',
      },
    ],
  },
];

const featuredOrderSlugs = [
  'wp-luxemart',
  'scaleup-dhaka-apparel',
  'next-saasify',
  'app-parceltrack',
  'brand-craftloom',
  'mern-cloudops',
] as const;

export function getFeaturedPortfolioProjects(limit = 6): PortfolioProject[] {
  const ordered = featuredOrderSlugs
    .map((slug) => portfolioProjects.find((p) => p.slug === slug))
    .filter((p): p is PortfolioProject => Boolean(p));
  return ordered.slice(0, limit);
}

export function getPortfolioBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: PortfolioProject;
  next: PortfolioProject;
  index: number;
  total: number;
} {
  const total = portfolioProjects.length;
  const idx = portfolioProjects.findIndex((p) => p.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const previous = portfolioProjects[(safeIdx - 1 + total) % total];
  const next = portfolioProjects[(safeIdx + 1) % total];
  return { previous, next, index: safeIdx, total };
}

export function parsePortfolioQuery(
  rawCategory: string | null,
  rawStack: string | null,
): { category: PortfolioCategoryId; webStack: WebStackId } {
  const legacyStacks: Array<Exclude<WebStackId, 'all'>> = ['wordpress', 'nextjs', 'mern'];
  if (rawCategory && legacyStacks.includes(rawCategory as Exclude<WebStackId, 'all'>)) {
    return {
      category: 'web-development',
      webStack: rawCategory as Exclude<WebStackId, 'all'>,
    };
  }

  const validCategories: PortfolioCategoryId[] = [
    'all',
    'web-development',
    'business-scale-up',
    'mobile-app-sqa',
    'brand-graphics',
  ];
  const category: PortfolioCategoryId =
    rawCategory && validCategories.includes(rawCategory as PortfolioCategoryId)
      ? (rawCategory as PortfolioCategoryId)
      : 'all';

  const validStacks: WebStackId[] = ['all', 'wordpress', 'nextjs', 'mern'];
  const webStack: WebStackId =
    category === 'web-development' && rawStack && validStacks.includes(rawStack as WebStackId)
      ? (rawStack as WebStackId)
      : 'all';

  return { category, webStack };
}
