'use client';

import PortfolioStackDeck from '@/components/portfolio/PortfolioStackDeck';
import {
  PortfolioCategoryId,
  getFeaturedPortfolioProjects,
  portfolioCategories,
  portfolioProjects,
} from '@/data/portfolio-data';
import { cn } from '@/utils/cn';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');

  const stackedProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return getFeaturedPortfolioProjects(5);
    }
    return portfolioProjects.filter((p) => p.category === activeCategory).slice(0, 5);
  }, [activeCategory]);

  const browseHref = activeCategory === 'all' ? '/portfolio' : `/portfolio?category=${activeCategory}`;

  return (
    <section
      aria-label="Selected Portfolio Work"
      className="bg-background-3 py-16 md:py-24 lg:py-28 dark:bg-background-7">
      <div className="main-container px-4 sm:px-6 lg:px-8">
        {/* Split Section Header (RevealAnimation kept above the sticky deck) */}
        <RevealAnimation delay={0.1}>
          <div className="mx-auto mb-10 flex max-w-[1120px] flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-bold tracking-tight leading-[1.12] text-secondary dark:text-accent text-balance">
                Selected Work Across Every Service
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-secondary/75 dark:text-accent/75">
                Scroll through our work one engagement at a time—across Web Development, Business Scale-UP &amp;
                Marketing, Mobile App &amp; SQA, and Brand Design.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href={browseHref}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-secondary px-6 text-sm font-semibold text-white transition-all hover:bg-primary-600 active:scale-95 dark:bg-white dark:text-secondary dark:hover:bg-primary-400">
                <span>Browse Full Portfolio</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </RevealAnimation>

        {/* Category Filter Tabs */}
        <nav
          aria-label="Filter homepage portfolio by category"
          className="mx-auto mb-8 flex max-w-[1120px] flex-wrap items-center gap-2 lg:mb-10">
          {portfolioCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={isActive}
                className={cn(
                  'cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-primary-500',
                  isActive
                    ? 'bg-secondary text-white shadow-xs dark:bg-white dark:text-secondary'
                    : 'border border-stroke-2 bg-white text-secondary/80 hover:border-stroke-3 hover:text-secondary dark:border-stroke-6 dark:bg-background-8 dark:text-accent/80 dark:hover:text-accent',
                )}>
                {cat.label}
              </button>
            );
          })}
        </nav>

        {/* Sticky Scroll-Stacking Portfolio Deck */}
        <PortfolioStackDeck
          projects={stackedProjects}
          closingCta={{
            heading: `Explore all ${portfolioProjects.length} projects across our full service suite.`,
            description:
              'Step into the complete Source 365 portfolio filtered by Web stack, B2B Growth Program, mobile engineering, and brand design—or start scoping your own.',
            primaryLabel: `Explore All ${portfolioProjects.length} Projects`,
            primaryHref: '/portfolio',
            secondaryLabel: 'Start a Project',
            secondaryHref: '/contact-us',
          }}
        />
      </div>
    </section>
  );
};

export default PortfolioSection;
