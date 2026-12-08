'use client';

import PortfolioStackDeck from '@/components/portfolio/PortfolioStackDeck';
import {
  PortfolioCategoryId,
  PortfolioProject,
  WebStackId,
  getFeaturedPortfolioProjects,
  parsePortfolioQuery,
  portfolioCategories,
  portfolioProjects as fallbackPortfolioProjects,
  webStackFilters,
} from '@/data/portfolio-data';
import { cn } from '@/utils/cn';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState, useTransition } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

const MAX_STACK_ITEMS = 6;

export default function PortfolioView({ projects: propProjects }: { projects?: PortfolioProject[] }) {
  const portfolioProjects = propProjects && propProjects.length > 0 ? propProjects : fallbackPortfolioProjects;
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = parsePortfolioQuery(searchParams.get('category'), searchParams.get('stack'));

  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>(initialQuery.category);
  const [activeWebStack, setActiveWebStack] = useState<WebStackId>(initialQuery.webStack);
  const [, startTransition] = useTransition();

  useEffect(() => {
    const parsed = parsePortfolioQuery(searchParams.get('category'), searchParams.get('stack'));
    setActiveCategory(parsed.category);
    setActiveWebStack(parsed.webStack);
  }, [searchParams]);

  const filteredProjects = useMemo<PortfolioProject[]>(() => {
    return portfolioProjects.filter((project) => {
      if (activeCategory !== 'all' && project.category !== activeCategory) {
        return false;
      }
      if (activeCategory === 'web-development' && activeWebStack !== 'all' && project.webStack !== activeWebStack) {
        return false;
      }
      return true;
    });
  }, [activeCategory, activeWebStack, portfolioProjects]);

  const { stackedProjects, archiveProjects } = useMemo(() => {
    if (activeCategory === 'all') {
      const dbFeatured = portfolioProjects.filter((p) => p.featured).slice(0, MAX_STACK_ITEMS);
      const flagship = dbFeatured.length > 0 ? dbFeatured : getFeaturedPortfolioProjects(MAX_STACK_ITEMS);
      const flagshipSlugs = new Set(flagship.map((p) => p.slug));
      const rest = portfolioProjects.filter((p) => !flagshipSlugs.has(p.slug));
      return { stackedProjects: flagship, archiveProjects: rest };
    }

    const stacked = filteredProjects.slice(0, MAX_STACK_ITEMS);
    const rest = filteredProjects.slice(MAX_STACK_ITEMS);
    return { stackedProjects: stacked, archiveProjects: rest };
  }, [activeCategory, filteredProjects, portfolioProjects]);

  const syncUrl = (nextCategory: PortfolioCategoryId, nextStack: WebStackId) => {
    startTransition(() => {
      if (nextCategory === 'all') {
        router.replace('/portfolio', { scroll: false });
        return;
      }
      if (nextCategory === 'web-development' && nextStack !== 'all') {
        router.replace(`/portfolio?category=web-development&stack=${nextStack}`, { scroll: false });
        return;
      }
      router.replace(`/portfolio?category=${nextCategory}`, { scroll: false });
    });
  };

  const handleCategorySelect = (category: PortfolioCategoryId) => {
    const nextStack: WebStackId = category === 'web-development' ? activeWebStack : 'all';
    setActiveCategory(category);
    setActiveWebStack(nextStack);
    syncUrl(category, nextStack);
  };

  const handleWebStackSelect = (stack: WebStackId) => {
    setActiveWebStack(stack);
    syncUrl('web-development', stack);
  };

  const currentCategoryMeta =
    portfolioCategories.find((c) => c.id === activeCategory) ?? portfolioCategories[0];

  const whatsappUrl =
    'https://wa.me/8801408185323?text=' +
    encodeURIComponent('Hello Source 365, I explored your portfolio and would like to discuss a project.');

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <div className="main-container px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <RevealAnimation delay={0.1}>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08] text-secondary dark:text-accent text-balance">
              Our Portfolio
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-secondary/75 dark:text-accent/75 text-balance">
              Scroll down to step through Source 365 projects one by one—filter by Web Development, Business Scale-UP
              &amp; Marketing, Mobile App &amp; SQA, or Brand Design.
            </p>
          </div>
        </RevealAnimation>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <nav
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center justify-center gap-2">
            {portfolioCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? portfolioProjects.length
                  : portfolioProjects.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategorySelect(cat.id)}
                  aria-pressed={isActive}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-normal transition-all focus-visible:outline-2 focus-visible:outline-primary-500',
                    isActive
                      ? 'bg-secondary font-medium text-white dark:bg-accent dark:text-secondary'
                      : 'bg-background-2 text-secondary/70 hover:text-secondary dark:bg-background-8 dark:text-accent/70 dark:hover:text-accent',
                  )}>
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums',
                      isActive
                        ? 'bg-white/20 text-white dark:bg-secondary/10 dark:text-secondary'
                        : 'bg-background-3 text-secondary/70 dark:bg-background-7 dark:text-accent/70',
                    )}>
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Secondary Web Stack Filter Row */}
          {activeCategory === 'web-development' && (
            <div
              role="group"
              aria-label="Filter Web Development by technology stack"
              className="mt-1 flex flex-wrap items-center justify-center gap-2">
              {webStackFilters.map((stack) => {
                const isActive = activeWebStack === stack.id;
                return (
                  <button
                    key={stack.id}
                    type="button"
                    onClick={() => handleWebStackSelect(stack.id)}
                    aria-pressed={isActive}
                    className={cn(
                      'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary-500',
                      isActive
                        ? 'bg-primary-600 text-white dark:bg-primary-500'
                        : 'border border-stroke-2 bg-white/80 text-secondary/75 hover:text-secondary dark:border-stroke-6 dark:bg-background-8 dark:text-accent/75 dark:hover:text-accent',
                    )}>
                    {stack.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky Scroll-Stacking Deck (No overflow-hidden or RevealAnimation ancestor) */}
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-secondary/65 dark:text-accent/65">
            <span>{currentCategoryMeta.description}</span>
            <span className="shrink-0 font-semibold tabular-nums">
              {stackedProjects.length} {stackedProjects.length === 1 ? 'project' : 'projects'} in stack
            </span>
          </div>

          <PortfolioStackDeck
            projects={stackedProjects}
            closingCta={{
              heading: 'Have a custom project in mind? Let’s scope it together.',
              description:
                'Whether you need custom Next.js or MERN engineering, a Business Scale-UP Growth Program with Server-Side Tracking, or a complete brand identity, our team delivers from analysis to scale.',
              primaryLabel: 'Discuss Your Project',
              primaryHref: '/contact-us',
              secondaryLabel: 'Chat on WhatsApp',
              secondaryHref: whatsappUrl,
              secondaryExternal: true,
            }}
          />
        </div>

        {/* Remaining Projects Archive Directory (keeps stack snappy while exposing all 16 items) */}
        {archiveProjects.length > 0 && (
          <div className="mt-20">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-secondary dark:text-accent">
                  More {activeCategory === 'all' ? 'Portfolio' : currentCategoryMeta.label} Projects
                </h2>
                <p className="mt-1 text-sm text-secondary/70 dark:text-accent/70">
                  Additional client engagements available to open with full 4-step walkthroughs.
                </p>
              </div>
              <span className="text-xs font-semibold tabular-nums text-secondary/65 dark:text-accent/65">
                +{archiveProjects.length} more {archiveProjects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {archiveProjects.map((project) => (
                <article
                  key={project.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-stroke-2/50 bg-background-2 shadow-none transition-transform duration-300 hover:-translate-y-1 dark:border-stroke-6/60 dark:bg-background-8">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0F1219]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent" />
                    <span className="absolute bottom-3 left-3.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {project.webStackLabel ?? project.categoryLabel}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">
                      {project.clientType}
                    </span>
                    <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight text-secondary transition-colors group-hover:text-primary-600 dark:text-accent dark:group-hover:text-primary-400">
                      <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-secondary/75 dark:text-accent/75">
                      {project.summary}
                    </p>
                    <div className="mt-4 border-t border-stroke-2/80 pt-3.5 dark:border-stroke-6/80">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary transition-colors hover:text-primary-600 dark:text-accent dark:hover:text-primary-400">
                        <span>View 4-Step Walkthrough</span>
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
