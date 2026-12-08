import { footerLinks } from '@/data/footer-data';
import { cn } from '@/utils/cn';
import facebook from '@public/images/icons/facebook.svg';
import instagram from '@public/images/icons/instagram.svg';
import linkedin from '@public/images/icons/linkedin.svg';
import tiktok from '@public/images/icons/tiktok.svg';
import youtube from '@public/images/icons/youtube.svg';
import headerLogoDark from '@public/images/logo/header-logo-dark.png';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/source365bd', icon: facebook },
  { label: 'Instagram', href: 'https://www.instagram.com/source365.official', icon: instagram },
  { label: 'YouTube', href: 'https://www.youtube.com/@source365', icon: youtube },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/source365', icon: linkedin },
  { label: 'TikTok', href: 'https://www.tiktok.com/@source365', icon: tiktok },
] as const;

const Footer = ({ className }: { className?: string }) => {
  return (
    <>
      <footer
        className={cn(
          'relative z-0 overflow-hidden rounded-t-2xl bg-black text-white sm:rounded-t-3xl lg:rounded-t-[32px] [contain:layout_style_paint]',
          className,
        )}>
        {/* Zero-JS GPU-composited dot matrix & Source 365 Red architectural glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_25%,#000_35%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none bg-[radial-gradient(ellipse_60%_45%_at_18%_0%,rgba(225,29,72,0.18),transparent_70%)]"
        />
        {/* Crisp top red accent rule on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-px bg-gradient-to-r from-transparent via-primary-500/60 to-transparent lg:block"
        />

        <div className="main-container relative z-10">
          {/* Desktop Bold Architectural Band / Compact Mobile Brand Block */}
          <div className="pt-12 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16">
            <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
              {/* Brand Column */}
              <div className="col-span-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end sm:justify-between lg:col-span-5 lg:flex-col lg:items-start lg:justify-between lg:pr-6">
                <div className="max-w-md lg:max-w-[440px]">
                  <Link
                    href="/"
                    aria-label="Source 365 Home"
                    className="inline-block w-[150px] sm:w-[175px] lg:w-[200px] rounded-sm focus-visible:outline-2 focus-visible:outline-primary-500">
                    <Image
                      src={headerLogoDark}
                      alt="Source 365 Logo"
                      sizes="(max-width: 640px) 150px, (max-width: 1024px) 175px, 200px"
                      loading="lazy"
                      className="h-auto w-full"
                    />
                  </Link>
                  <p className="mt-4 text-sm leading-relaxed text-white/65 lg:mt-6 lg:text-2xl lg:font-medium lg:leading-snug lg:tracking-tight lg:text-white">
                    Full-service IT Services, Boosting Service, and Growth Programs engineered to scale ambitious brands.
                  </p>

                  {/* Desktop Direct Contact Anchor */}
                  <div className="mt-8 hidden items-center gap-6 border-t border-white/10 pt-6 lg:flex">
                    <a
                      href="tel:01931623820"
                      aria-label="Call Source 365 direct hotline at 01931-623820"
                      className="group inline-flex flex-col gap-0.5 rounded-xs focus-visible:outline-2 focus-visible:outline-primary-500">
                      <span className="text-xs font-medium uppercase tracking-widest text-primary-400">
                        Direct Hotline
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-lg font-medium tabular-nums text-white transition-colors group-hover:text-primary-400">
                        01931-623820
                        <ArrowUpRight className="size-4 text-white/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-400" />
                      </span>
                    </a>
                    <span aria-hidden="true" className="h-8 w-px bg-white/10" />
                    <Link
                      href="/contact-us"
                      className="group inline-flex flex-col gap-0.5 rounded-xs focus-visible:outline-2 focus-visible:outline-primary-500">
                      <span className="text-xs font-medium uppercase tracking-widest text-white/50">
                        Start a Project
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-lg font-medium text-white transition-colors group-hover:text-primary-400">
                        Book Consultation
                        <ArrowUpRight className="size-4 text-white/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-400" />
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Social Icons */}
                <div className="flex flex-wrap items-center gap-2.5 lg:pt-2">
                  {socialLinks.map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} (opens in a new tab)`}
                      className="group inline-flex size-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] transition-colors duration-200 hover:border-primary-500 hover:bg-primary-500/20 active:scale-95 lg:size-11 focus-visible:outline-2 focus-visible:outline-primary-500">
                      <Image
                        className="size-4 brightness-0 invert opacity-75 transition-opacity duration-200 group-hover:opacity-100"
                        src={icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Navigation Columns — Architectural Numbered Columns on Desktop */}
              <nav
                aria-label="Footer navigation"
                className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-7 lg:gap-x-0">
                {footerLinks.map(({ title, links }, index) => {
                  const isLastGroup = index === footerLinks.length - 1;
                  const columnNumber = `0${index + 1}`;
                  return (
                    <div
                      key={title}
                      className={cn(
                        'lg:border-l lg:border-white/10 lg:px-6 xl:px-7 lg:last:pr-0',
                        isLastGroup &&
                          'col-span-2 border-t border-white/10 pt-6 sm:col-span-1 sm:border-t-0 sm:pt-0',
                      )}>
                      <div className="flex flex-col gap-1">
                        <span
                          aria-hidden="true"
                          className="hidden text-xs font-semibold tabular-nums tracking-widest text-primary-500 lg:inline">
                          {columnNumber}
                        </span>
                        <h3 className="text-sm font-semibold tracking-wide text-white lg:text-base">{title}</h3>
                      </div>
                      <ul
                        className={cn(
                          'mt-3.5 lg:mt-5',
                          isLastGroup
                            ? 'grid grid-cols-2 gap-x-6 gap-y-2.5 sm:block sm:space-y-2.5 lg:space-y-3'
                            : 'space-y-2.5 lg:space-y-3',
                        )}>
                        {links.map(({ label, href }) => (
                          <li key={label}>
                            <Link
                              href={href}
                              className="group relative inline-flex items-center py-0.5 text-sm text-white/65 transition-colors duration-200 hover:text-white lg:text-base focus-visible:outline-2 focus-visible:outline-primary-500 rounded-xs">
                              <span
                                aria-hidden="true"
                                className="hidden size-1.5 -ml-3.5 mr-2 rounded-full bg-primary-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:inline-block"
                              />
                              <span>{label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Monumental Unified Architectural Wordmark — Desktop Only */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden select-none overflow-hidden border-t border-b border-white/10 pt-8 pb-5 lg:block">
            <svg
              viewBox="0 0 1146 168"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
              className="block h-auto w-full"
              role="presentation">
              <text
                x="573"
                y="154"
                textAnchor="middle"
                fontFamily="var(--font-interTight), Inter Tight, sans-serif"
                fontWeight="700"
                fontSize="200"
                letterSpacing="-8">
                <tspan fill="rgba(255,255,255,0.09)">SOURCE</tspan>
                <tspan fill="rgba(225,29,72,0.36)"> 365</tspan>
              </text>
            </svg>
          </div>

          {/* Bottom Bar — right-padded on smaller viewports to clear fixed floating buttons */}
          <div className="border-t border-white/10 py-6 pr-14 sm:py-7 lg:border-t-0 lg:py-6 xl:pr-0">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-white/65 lg:text-sm">
                &copy; 2025 <strong className="font-medium text-white">Source 365</strong>. All Rights Reserved.
              </p>
              <p className="text-xs leading-relaxed text-white/60 lg:text-sm">A to Z Digital Solutions</p>
            </div>
          </div>
        </div>
      </footer>

      <ThemeToggle />
    </>
  );
};

Footer.displayName = 'Footer';
export default Footer;
