'use client';

import PortfolioStackDeck from '@/components/portfolio/PortfolioStackDeck';
import {
  PortfolioCategoryId,
  PortfolioProject,
  getFeaturedPortfolioProjects,
  portfolioCategories,
  portfolioProjects as fallbackProjects,
} from '@/data/portfolio-data';
import { ButtonWithIcon } from '@/components/ui/button/ButtonWithIcon';
import { cn } from '@/utils/cn';
import { useMemo, useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

const PortfolioSection = ({ projects }: { projects?: PortfolioProject[] }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');
  const allProjects = projects && projects.length > 0 ? projects : fallbackProjects;

  const stackedProjects = useMemo(() => {
    if (activeCategory === 'all') {
      const featured = allProjects.filter((p) => p.featured);
      return (featured.length > 0 ? featured : projects ? allProjects : getFeaturedPortfolioProjects(5)).slice(0, 5);
    }
    return allProjects.filter((p) => p.category === activeCategory).slice(0, 5);
  }, [activeCategory, allProjects, projects]);

  const browseHref = activeCategory === 'all' ? '/portfolio' : `/portfolio?category=${activeCategory}`;

  return (
    <section
      aria-label="Our Work"
      className="bg-white pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px] dark:bg-black">
      <div className="main-container">
        {/* Split Section Header (RevealAnimation kept above the sticky deck) */}
        <RevealAnimation delay={0.1}>
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:mb-10">
            <h2 className="text-secondary dark:text-accent font-medium">
              Our Work
            </h2>

            <div className="shrink-0">
              <ButtonWithIcon href={browseHref} label="Browse Full Portfolio" />
            </div>
          </div>
        </RevealAnimation>

        {/* Category Filter Tabs */}
        <nav
          aria-label="Filter homepage portfolio by category"
          className="mb-8 flex flex-wrap items-center gap-2 lg:mb-10">
          {portfolioCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={isActive}
                className={cn(
                  'cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-normal transition-all focus-visible:outline-2 focus-visible:outline-primary-500',
                  isActive
                    ? 'bg-secondary text-white dark:bg-accent dark:text-secondary font-medium'
                    : 'bg-background-2 text-secondary/70 hover:text-secondary dark:bg-background-8 dark:text-accent/70 dark:hover:text-accent',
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
            heading: `Explore all ${allProjects.length} projects across our full service suite.`,
            description:
              'Step into the complete Source 365 portfolio filtered by Web stack, B2B Growth Program, mobile engineering, and brand design—or start scoping your own.',
            primaryLabel: `Explore All ${allProjects.length} Projects`,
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
