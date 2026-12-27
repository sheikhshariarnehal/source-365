import {
  IconAperture,
  IconArticle,
  IconBriefcase,
  IconChartBar,
  IconHelpCircle,
  IconHomeEdit,
  IconInbox,
  IconLayoutDashboard,
  IconMessageStar,
  IconSettings,
  IconUsersGroup,
} from '@tabler/icons-react';

export interface AdminMenuItem {
  id: string;
  title?: string;
  subheader?: string;
  icon?: typeof IconAperture;
  href?: string;
  chipKey?: 'newInquiries';
}

export const AdminMenuItems: AdminMenuItem[] = [
  { id: 'group-main', subheader: 'Overview' },
  { id: 'overview', title: 'Overview', icon: IconAperture, href: '/admin' },
  { id: 'inquiries', title: 'Inquiries', icon: IconInbox, href: '/admin/inquiries', chipKey: 'newInquiries' },
  { id: 'group-content', subheader: 'Website Content' },
  { id: 'home', title: 'Home Page', icon: IconHomeEdit, href: '/admin/home' },
  { id: 'portfolio', title: 'Portfolio', icon: IconBriefcase, href: '/admin/portfolio' },
  { id: 'blogs', title: 'Blog', icon: IconArticle, href: '/admin/blogs' },
  { id: 'testimonials', title: 'Testimonials', icon: IconMessageStar, href: '/admin/testimonials' },
  { id: 'team', title: 'Team', icon: IconUsersGroup, href: '/admin/team' },
  { id: 'faqs', title: 'FAQs', icon: IconHelpCircle, href: '/admin/faqs' },
  { id: 'site-content', title: 'Site Content', icon: IconLayoutDashboard, href: '/admin/site-content' },
  { id: 'group-system', subheader: 'Configuration' },
  { id: 'tracking', title: 'Tracking & Analytics', icon: IconChartBar, href: '/admin/tracking' },
  { id: 'settings', title: 'Settings', icon: IconSettings, href: '/admin/settings' },
];
