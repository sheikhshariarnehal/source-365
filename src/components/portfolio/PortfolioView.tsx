'use client';

import PortfolioStackDeck from '@/components/portfolio/PortfolioStackDeck';
import {
  TemplateCategoryFilter,
  type TemplateCategoryItem,
} from '@/components/templates';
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
const INDUSTRY_PREFIX = 'industry:';

function parseActiveFilter(categoryParam: string | null, stackParam: string | null): {
  filterId: string;
  webStack: WebStackId;
} {
  if (categoryParam && categoryParam.startsWith(INDUSTRY_PREFIX)) {
    return { filterId: categoryParam, webStack: 'all' };
  }
  const parsed = parsePortfolioQuery(categoryParam, stackParam);
  return { filterId: parsed.category, webStack: parsed.webStack };
}

export default function PortfolioView({ projects: propProjects }: { projects?: PortfolioProject[] }) {
  const portfolioProjects = propProjects && propProjects.length > 0 ? propProjects : fallbackPortfolioProjects;
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = parseActiveFilter(searchParams.get('category'), searchParams.get('stack'));

  const [activeFilterId, setActiveFilterId] = useState<string>(initialQuery.filterId);
  const [activeWebStack, setActiveWebStack] = useState<WebStackId>(initialQuery.webStack);
  const [, startTransition] = useTransition();

  useEffect(() => {
    const parsed = parseActiveFilter(searchParams.get('category'), searchParams.get('stack'));
    setActiveFilterId(parsed.filterId);
    setActiveWebStack(parsed.webStack);
  }, [searchParams]);

  // Build PrebuiltUI-style category pills combining core service categories + dynamic DB industries
  const categoryItems = useMemo<TemplateCategoryItem[]>(() => {
    const baseItems: TemplateCategoryItem[] = portfolioCategories.map((cat) => ({
      id: cat.id,
      label: cat.id === 'all' ? 'All' : cat.label,
    }));

    const existingLabels = new Set(baseItems.map((item) => item.label.toLowerCase()));
    const seenIndustries = new Set<string>();

    for (const project of portfolioProjects) {
      const industry = project.clientType?.trim();
      if (!industry) {
        continue;
      }
      const lower = industry.toLowerCase();
      if (existingLabels.has(lower) || seenIndustries.has(lower)) {
        continue;
      }
      seenIndustries.add(lower);
      baseItems.push({
        id: `${INDUSTRY_PREFIX}${industry}`,
        label: industry,
      });
    }

    return baseItems;
  }, [portfolioProjects]);

  const filteredProjects = useMemo<PortfolioProject[]>(() => {
    return portfolioProjects.filter((project) => {
      if (activeFilterId === 'all') {
        return true;
      }
      if (activeFilterId.startsWith(INDUSTRY_PREFIX)) {
        const targetIndustry = activeFilterId.slice(INDUSTRY_PREFIX.length).toLowerCase();
        return project.clientType?.trim().toLowerCase() === targetIndustry;
      }
      if (project.category !== activeFilterId) {
        return false;
      }
      if (activeFilterId === 'web-development' && activeWebStack !== 'all' && project.webStack !== activeWebStack) {
        return false;
      }
      return true;
    });
  }, [activeFilterId, activeWebStack, portfolioProjects]);

  const { stackedProjects, archiveProjects } = useMemo(() => {
    if (activeFilterId === 'all') {
      const dbFeatured = portfolioProjects.filter((p) => p.featured).slice(0, MAX_STACK_ITEMS);
      const flagship = dbFeatured.length > 0 ? dbFeatured : getFeaturedPortfolioProjects(MAX_STACK_ITEMS);
      const flagshipSlugs = new Set(flagship.map((p) => p.slug));
      const rest = portfolioProjects.filter((p) => !flagshipSlugs.has(p.slug));
      return { stackedProjects: flagship, archiveProjects: rest };
    }

    const stacked = filteredProjects.slice(0, MAX_STACK_ITEMS);
    const rest = filteredProjects.slice(MAX_STACK_ITEMS);
    return { stackedProjects: stacked, archiveProjects: rest };
  }, [activeFilterId, filteredProjects, portfolioProjects]);

  const syncUrl = (nextFilterId: string, nextStack: WebStackId) => {
    startTransition(() => {
      if (nextFilterId === 'all') {
        router.replace('/portfolio', { scroll: false });
        return;
      }
      if (nextFilterId === 'web-development' && nextStack !== 'all') {
        router.replace(`/portfolio?category=web-development&stack=${nextStack}`, { scroll: false });
        return;
      }
      router.replace(`/portfolio?category=${encodeURIComponent(nextFilterId)}`, { scroll: false });
    });
  };

  const handleCategorySelect = (nextFilterId: string) => {
    const nextStack: WebStackId = nextFilterId === 'web-development' ? activeWebStack : 'all';
    setActiveFilterId(nextFilterId);
    setActiveWebStack(nextStack);
    syncUrl(nextFilterId, nextStack);
  };

  const handleWebStackSelect = (stack: WebStackId) => {
    setActiveWebStack(stack);
    syncUrl('web-development', stack);
  };

  const activeCategoryMeta = useMemo(() => {
    if (activeFilterId.startsWith(INDUSTRY_PREFIX)) {
      const industryLabel = activeFilterId.slice(INDUSTRY_PREFIX.length);
      return {
        label: industryLabel,
        description: `Curated ${industryLabel} web, product, and brand engagements built by Source 365.`,
      };
    }
    const found = portfolioCategories.find((c) => c.id === (activeFilterId as PortfolioCategoryId));
    return found ?? portfolioCategories[0];
  }, [activeFilterId]);

  const whatsappUrl =
    'https://wa.me/8801408185323?text=' +
    encodeURIComponent('Hello Source 365, I explored your portfolio and would like to discuss a project.');

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <div className="main-container px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <RevealAnimation delay={0.1}>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-secondary dark:text-accent text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-[54px]">
              Our Portfolio
            </h1>
            <p className="text-secondary/75 dark:text-accent/75 mt-4 text-base leading-relaxed text-balance sm:text-lg">
              Scroll down to step through Source 365 projects one by one—filter by Web Development, Business Scale-UP
              &amp; Marketing, Mobile App &amp; SQA, Brand Design, or industry.
            </p>
          </div>
        </RevealAnimation>

        {/* Cloned PrebuiltUI Category Filter Buttons */}
        <div className="mt-10 flex flex-col items-center">
          <TemplateCategoryFilter
            items={categoryItems}
            activeCategory={activeFilterId}
            onCategoryChange={handleCategorySelect}
            initialVisibleCount={7}
            className="mt-0 mb-0"
          />

          {/* Secondary Web Stack Filter Row */}
          {activeFilterId === 'web-development' && (
            <div
              role="group"
              aria-label="Filter Web Development by technology stack"
              className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {webStackFilters.map((stack) => {
                const isActive = activeWebStack === stack.id;
                return (
                  <button
                    key={stack.id}
                    type="button"
                    onClick={() => handleWebStackSelect(stack.id)}
                    aria-pressed={isActive}
                    className={cn(
                      'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200',
                      isActive
                        ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm dark:border-white dark:bg-white dark:text-zinc-900'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200',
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
          <div className="text-secondary/65 dark:text-accent/65 mb-5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
            <span>{activeCategoryMeta.description}</span>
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
                <h2 className="text-secondary dark:text-accent text-2xl font-bold tracking-tight sm:text-3xl">
                  More {activeFilterId === 'all' ? 'Portfolio' : activeCategoryMeta.label} Projects
                </h2>
                <p className="text-secondary/70 dark:text-accent/70 mt-1 text-sm">
                  Additional client engagements available to open with full 4-step walkthroughs.
                </p>
              </div>
              <span className="text-secondary/65 dark:text-accent/65 text-xs font-semibold tabular-nums">
                +{archiveProjects.length} more {archiveProjects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {archiveProjects.map((project) => (
                <article
                  key={project.slug}
                  className="group border-stroke-2/50 bg-background-2 dark:border-stroke-6/60 dark:bg-background-8 flex h-full flex-col overflow-hidden rounded-[20px] border shadow-none transition-transform duration-300 hover:-translate-y-1">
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
                    <span className="text-primary-600 dark:text-primary-400 text-xs font-semibold">
                      {project.clientType}
                    </span>
                    <h3 className="text-secondary group-hover:text-primary-600 dark:text-accent dark:group-hover:text-primary-400 mt-1.5 text-lg leading-snug font-semibold tracking-tight transition-colors">
                      <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="text-secondary/75 dark:text-accent/75 mt-2 line-clamp-2 flex-1 text-sm leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="border-stroke-2/80 dark:border-stroke-6/80 mt-4 border-t pt-3.5">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="text-secondary hover:text-primary-600 dark:text-accent dark:hover:text-primary-400 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors">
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
