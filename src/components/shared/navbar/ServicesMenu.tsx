'use client';

import React from 'react';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { IconType } from 'react-icons';
import {
  PiTrendUp,
  PiRocketLaunch,
  PiMegaphone,
  PiGlobe,
  PiDeviceMobile,
  PiPulse,
  PiShieldCheck,
  PiMagnifyingGlass,
  PiPalette,
  PiSquaresFour,
  PiArrowRight,
  PiArrowUpRight,
} from 'react-icons/pi';

interface ServiceItem {
  title: string;
  desc: string;
  href: string;
  icon: IconType;
}

const featuredServices: ServiceItem[] = [
  {
    title: 'Business Scale-Up Service',
    desc: 'Dedicated growth strategy, sales funnels & key account management',
    href: '/business-scale-up',
    icon: PiTrendUp,
  },
  {
    title: 'Business Setup & Growth Service',
    desc: 'End-to-end brand, storefront, tracking & launch foundation',
    href: '/services/business-setup-and-growth',
    icon: PiRocketLaunch,
  },
  {
    title: 'Ads Campaign Service',
    desc: 'ROI-driven Meta, Google & multi-channel paid acquisition',
    href: '/services/ads-campaign',
    icon: PiMegaphone,
  },
];

const coreItServices: ServiceItem[] = [
  {
    title: 'Web Development',
    desc: 'Custom web applications, portals & SaaS platforms',
    href: '/services/web-development',
    icon: PiGlobe,
  },
  {
    title: 'Mobile App Development',
    desc: 'Native iOS & Android mobile applications',
    href: '/services/app-development',
    icon: PiDeviceMobile,
  },
  {
    title: 'Server-Side Tracking',
    desc: 'Meta CAPI, GA4 & precision conversion tracking',
    href: '/services/server-side-tracking',
    icon: PiPulse,
  },
  {
    title: 'Software QA & Testing',
    desc: 'Automated test suites & software reliability',
    href: '/services/sqa',
    icon: PiShieldCheck,
  },
  {
    title: 'SEO & Search Visibility',
    desc: 'Technical site audits, backlinks & top rankings',
    href: '/services/seo',
    icon: PiMagnifyingGlass,
  },
  {
    title: 'UI/UX & Brand Design',
    desc: 'Product design systems, UI & visual branding',
    href: '/services/graphics-design',
    icon: PiPalette,
  },
];

export default function ServicesMenu({
  menuDropdownId,
  setMenuDropdownId,
}: {
  menuDropdownId: string | null;
  setMenuDropdownId: (id: string | null) => void;
}) {
  const handleClose = () => setMenuDropdownId(null);
  const isOpen = menuDropdownId === 'services-mega-menu';

  return (
    <div>
      {/* Hover bridge */}
      <div
        className={cn(
          'dropdown-menu-bridge pointer-events-none absolute top-full -left-4 z-40 h-5 w-[756px] bg-transparent',
          isOpen ? '!pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      {/* IT Services Mega Menu */}
      <div
        id="services-mega-menu"
        aria-hidden={!isOpen}
        className={cn(
          'dropdown-menu pointer-events-none absolute top-full -left-4 z-50 mt-2 w-[756px] rounded-[20px] bg-white p-4 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.16),0_0_0_1px_rgba(15,23,42,0.06)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#0e1219] dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.08)]',
          isOpen
            ? '!pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-1.5 opacity-0',
        )}>
        {/* Priority Growth & Ads Services (Top 3-Column Row) */}
        <div className="grid grid-cols-3 gap-2">
          {featuredServices.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                onClick={handleClose}
                tabIndex={isOpen ? 0 : -1}
                className="group flex flex-col justify-between rounded-xl bg-background-2 p-3.5 transition-colors duration-150 hover:bg-primary-50/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1 dark:bg-white/[0.035] dark:hover:bg-primary-500/[0.09] dark:focus-visible:ring-offset-[#0e1219]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600 transition-colors duration-150 group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-500/15 dark:text-primary-400 dark:group-hover:bg-primary-500 dark:group-hover:text-white">
                      <Icon size={18} />
                    </div>
                    <PiArrowUpRight
                      size={15}
                      className="text-secondary/35 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-600 dark:text-accent/35 dark:group-hover:text-primary-400"
                    />
                  </div>
                  <span className="mt-3 block text-sm font-semibold leading-snug text-secondary transition-colors group-hover:text-primary-600 dark:text-accent dark:group-hover:text-primary-400">
                    {service.title}
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-secondary/70 dark:text-accent/70">
                    {service.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Core IT Services (2-Column Grid) */}
        <div className="mt-3 border-t border-stroke-1/80 pt-3 dark:border-stroke-6/80">
          <div className="grid grid-cols-2 gap-1.5">
            {coreItServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  onClick={handleClose}
                  tabIndex={isOpen ? 0 : -1}
                  className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors duration-150 hover:bg-background-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1 dark:hover:bg-white/[0.04] dark:focus-visible:ring-offset-[#0e1219]">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background-2 text-secondary/75 transition-colors duration-150 group-hover:bg-primary-50 group-hover:text-primary-600 dark:bg-white/[0.05] dark:text-accent/75 dark:group-hover:bg-primary-500/15 dark:group-hover:text-primary-400">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-secondary transition-colors group-hover:text-primary-600 dark:text-accent dark:group-hover:text-primary-400">
                      {service.title}
                    </span>
                    <p className="mt-0.5 truncate text-xs text-secondary/70 dark:text-accent/70">
                      {service.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Footer Bar */}
        <div className="mt-3 flex items-center justify-between border-t border-stroke-1/80 px-1.5 pt-3 text-xs dark:border-stroke-6/80">
          <Link
            href="/services"
            onClick={handleClose}
            tabIndex={isOpen ? 0 : -1}
            className="group inline-flex items-center gap-2 font-medium text-secondary/80 transition-colors hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md px-1 py-0.5 dark:text-accent/80 dark:hover:text-primary-400">
            <PiSquaresFour
              size={15}
              className="text-secondary/60 transition-colors group-hover:text-primary-600 dark:text-accent/60 dark:group-hover:text-primary-400"
            />
            <span>All IT Services Directory</span>
          </Link>
          <Link
            href="/contact-us"
            onClick={handleClose}
            tabIndex={isOpen ? 0 : -1}
            className="group inline-flex items-center gap-1.5 font-medium text-primary-600 transition-colors hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md px-1 py-0.5 dark:text-primary-400 dark:hover:text-primary-300">
            <span>Speak with an Architect</span>
            <PiArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
