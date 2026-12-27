import type { PartnerVideoTestimonial } from '@/data/partner-videos';
import type {
  PortfolioGalleryFrame,
  PortfolioProject,
  ProcessPhaseStep,
} from '@/data/portfolio-data';
import type { IBlogPost } from '@/interface';

export interface PartnerLogoRecord {
  id: string;
  name: string;
  light_logo_url: string;
  dark_logo_url: string;
  website_url: string | null;
  display_order: number;
  is_active: boolean;
}

export interface PortfolioIndustryRow {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  created_at?: string;
}

export interface PortfolioProjectRow {
  id: string;
  slug: string;
  title: string;
  client_type: string;
  category: 'web-development' | 'business-scale-up' | 'mobile-app-sqa' | 'brand-graphics';
  category_label: string;
  web_stack: 'wordpress' | 'nextjs' | 'mern' | null;
  web_stack_label: string | null;
  summary: string;
  thumbnail_url: string;
  gallery: PortfolioGalleryFrame[];
  live_url: string | null;
  deliverables: string[];
  tags: string[];
  highlight: string;
  walkthrough: ProcessPhaseStep[];
  featured_on_home: boolean;
  display_order: number;
  is_published: boolean;
}

export interface PartnerStoryRow {
  id: string;
  name: string;
  role: string;
  company: string;
  duration: string;
  poster_image_url: string;
  video_url: string | null;
  headline_quote: string;
  full_quote: string;
  caption_lead: string;
  caption_highlight: string;
  display_order: number;
  is_published: boolean;
  show_on_business_scale_up?: boolean;
}

export interface BusinessSectionVisibility {
  is_visible: boolean;
}

export interface BusinessHeroContent extends BusinessSectionVisibility {
  seo_title: string;
  seo_description: string;
  heading: string;
  description: string;
  badges: string[];
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  image_url: string;
  image_alt: string;
  phone_label: string;
  phone_href: string;
  website_label: string;
  website_href: string;
}

export interface BusinessResultsContent extends BusinessSectionVisibility {
  badge: string;
  heading: string;
  description: string;
  cards: Array<{
    id: string;
    icon: string;
    value: string;
    suffix: string;
    label: string;
    sublabel: string;
  }>;
}

export interface BusinessTestimonialsContent extends BusinessSectionVisibility {
  badge: string;
  heading: string;
  description: string;
}

export interface BusinessFaqContent extends BusinessSectionVisibility {
  badge: string;
  heading: string;
  description: string;
}

export interface BusinessCtaContent extends BusinessSectionVisibility {
  badge: string;
  heading: string;
  description: string;
  phone_label: string;
  phone_href: string;
  website_label: string;
  website_href: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
}

export interface ClientReviewRow {
  id: string;
  name: string;
  position: string;
  company: string;
  quote: string;
  avatar_url: string;
  display_order: number;
  is_published: boolean;
}

export interface BlogPostRow {
  id: string;
  slug: string;
  title: string;
  tag: string;
  author: string;
  author_image_url: string;
  thumbnail_url: string;
  description: string;
  content_html: string;
  read_time: string;
  publish_date: string;
  is_published: boolean;
}

export interface TeamMemberRow {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar_url: string;
  social_links: {
    facebook?: string;
    dribbble?: string;
    github?: string;
    linkedin?: string;
  };
  display_order: number;
  is_published: boolean;
}

export interface FaqCategoryRow {
  id: string;
  slug: string;
  title: string;
  display_order: number;
  is_active: boolean;
}

export interface FaqItemRow {
  id: string;
  category_id: string;
  question: string;
  answer: string;
  display_order: number;
  is_published: boolean;
}

export interface FaqCategoryWithItems extends FaqCategoryRow {
  items: FaqItemRow[];
}

export interface ConsultationInquiryRow {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  service_of_interest: string;
  project_details: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed' | 'archived';
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface HomeHeroEcosystemCard {
  id: string;
  title: string;
}

export interface HomeHeroContent {
  heading: string;
  description: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  trust_badge_count: string;
  trust_title: string;
  trust_subtitle: string;
  trust_avatars: string[];
  show_ecosystem_diagram: boolean;
  ecosystem_svg_url?: string;
  ecosystem_svg_alt?: string;
  ecosystem_animation_enabled: boolean;
  ecosystem_orbits_enabled: boolean;
  ecosystem_card_float_enabled: boolean;
  ecosystem_cards: HomeHeroEcosystemCard[];
  show_partner_marquee: boolean;
}

export interface HomeServiceItem {
  id: string;
  icon_type: 'shape' | 'svg' | 'lucide';
  icon: string;
  title: string;
  description: string;
}

export interface HomeServicesContent {
  badge: string;
  heading: string;
  description: string;
  cta_label: string;
  cta_href: string;
  items: HomeServiceItem[];
}

export interface HomeProcessStepItem {
  id: string;
  step_number: string;
  title: string;
  description: string;
  deliverable: string;
  handoff: string;
  icon: string;
}

export interface HomeProcessContent {
  heading: string;
  steps: HomeProcessStepItem[];
}

export interface HomeOverviewContent {
  heading: string;
  description: string;
  cta_label: string;
  cta_href: string;
  photo_url: string;
  stats: Array<{
    value: string;
    suffix: string;
    label: string;
    sublabel?: string;
  }>;
  trustpilot: {
    rating: string;
    out_of: string;
    qualifier: string;
  };
}

export interface HomeWhyUsFeatureItem {
  id: string;
  icon_type: 'shape' | 'lucide';
  icon: string;
  title: string;
  description: string;
  side: 'left' | 'right';
}

export interface HomeWhyUsContent {
  badge: string;
  heading: string;
  description: string;
  cta_label: string;
  cta_href: string;
  features: HomeWhyUsFeatureItem[];
}

export interface WhyUsMediaContent {
  media_type: 'image' | 'video';
  media_url: string;
  poster_url: string;
  alt_text: string;
}

export interface HomeAuditChecklistItem {
  id: string;
  title: string;
  description: string;
}

export interface HomeAuditContent {
  heading: string;
  description: string;
  checklist: HomeAuditChecklistItem[];
  cta_label: string;
  cta_href: string;
  phone_label: string;
  phone_href: string;
  image_url: string;
  image_alt: string;
}

export interface HomeCtaContent {
  heading: string;
  description: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  secondary_open_new_tab: boolean;
}

export interface AboutVisionContent {
  badge: string;
  heading: string;
  description: string;
  gallery_images: [string, string, string];
}

export interface AboutMissionContent {
  badge: string;
  heading: string;
  description: string;
  task_card: {
    title: string;
    person_name: string;
    person_role: string;
    avatar_url: string;
    time_label: string;
  };
  progress_card: {
    title: string;
    avatar_url: string;
  };
  highlight_card: {
    title: string;
    subtitle: string;
    avatars: [string, string, string];
  };
}

export interface AboutSuccessContent {
  heading: string;
  description: string;
  counters: Array<{
    value: number;
    suffix: string;
    label: string;
  }>;
}

export interface AboutWhyChooseContent {
  badge: string;
  heading: string;
  description: string;
  features: Array<{
    icon: string;
    label: string;
  }>;
  main_image_url: string;
  secondary_image_url: string;
  chart_image_url: string;
}

export interface CustomPageRow {
  id: string;
  title: string;
  slug: string;
  html_content: string;
  meta_title: string | null;
  meta_description: string | null;
  no_index: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

/** Custom Page row without the (potentially large) HTML body, for admin listings. */
export type CustomPageSummary = Omit<CustomPageRow, 'html_content'>;

export type { TrackingSettings } from '@/lib/tracking/config';

export interface SiteSettingsContent {
  office_address: string;
  email: string;
  phones_display: string;
  primary_phone_href: string;
  whatsapp_number: string;
  whatsapp_message: string;
  social_links: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    linkedin?: string;
    tiktok?: string;
  };
}

export function mapPortfolioRow(row: PortfolioProjectRow): PortfolioProject {
  const defaultSteps: [ProcessPhaseStep, ProcessPhaseStep, ProcessPhaseStep, ProcessPhaseStep] = [
    {
      phase: '01',
      title: 'Business Analysis',
      summary: row.walkthrough?.[0]?.summary || row.summary,
      output: row.walkthrough?.[0]?.output || 'Discovery audit',
    },
    {
      phase: '02',
      title: 'Build Strategy',
      summary: row.walkthrough?.[1]?.summary || row.summary,
      output: row.walkthrough?.[1]?.output || 'Architecture blueprint',
    },
    {
      phase: '03',
      title: 'Execution',
      summary: row.walkthrough?.[2]?.summary || row.summary,
      output: row.walkthrough?.[2]?.output || 'Production delivery',
    },
    {
      phase: '04',
      title: 'Monitoring & Scale',
      summary: row.walkthrough?.[3]?.summary || row.summary,
      output: row.walkthrough?.[3]?.output || 'Tracking & reporting',
    },
  ];

  return {
    slug: row.slug,
    title: row.title,
    clientType: row.client_type,
    category: row.category,
    categoryLabel: row.category_label,
    webStack: row.web_stack ?? undefined,
    webStackLabel: row.web_stack_label ?? undefined,
    summary: row.summary,
    image: row.thumbnail_url,
    gallery: Array.isArray(row.gallery) && row.gallery.length > 0 ? row.gallery : [{ src: row.thumbnail_url, caption: row.title }],
    deliverables: row.deliverables ?? [],
    tags: row.tags ?? [],
    liveUrl: row.live_url ?? undefined,
    featured: row.featured_on_home,
    highlight: row.highlight || row.category_label,
    steps: defaultSteps,
  };
}

export function mapPartnerStoryRow(row: PartnerStoryRow, index: number): PartnerVideoTestimonial {
  return {
    id: index + 1,
    name: row.name,
    role: row.role,
    company: row.company,
    posterImage: row.poster_image_url,
    videoUrl: row.video_url ?? undefined,
    duration: row.duration,
    headlineQuote: row.headline_quote,
    fullQuote: row.full_quote,
    captionLead: row.caption_lead,
    captionHighlight: row.caption_highlight,
  };
}

export function mapBlogRow(row: BlogPostRow): IBlogPost & { contentHtml?: string } {
  return {
    slug: row.slug,
    title: row.title,
    tag: row.tag,
    author: row.author,
    authorImage: row.author_image_url,
    publishDate: row.publish_date,
    description: row.description,
    thumbnail: row.thumbnail_url,
    readTime: row.read_time,
    content: row.content_html,
    contentHtml: row.content_html,
  };
}
