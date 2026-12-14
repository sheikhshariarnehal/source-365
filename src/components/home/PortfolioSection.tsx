'use client';

import PortfolioStackDeck from '@/components/portfolio/PortfolioStackDeck';
import {
  TemplateCategoryFilter,
  type TemplateCategoryItem,
} from '@/components/templates';
import { ButtonWithIcon } from '@/components/ui/button/ButtonWithIcon';
import {
  PortfolioProject,
  getFeaturedPortfolioProjects,
  portfolioCategories,
  portfolioProjects as fallbackProjects,
} from '@/data/portfolio-data';
import { useMemo, useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

const INDUSTRY_PREFIX = 'industry:';

const PortfolioSection = ({ projects }: { projects?: PortfolioProject[] }) => {
  const [activeFilterId, setActiveFilterId] = useState<string>('all');
  const allProjects = projects && projects.length > 0 ? projects : fallbackProjects;

  const categoryItems = useMemo<TemplateCategoryItem[]>(() => {
    const baseItems: TemplateCategoryItem[] = portfolioCategories.map((cat) => ({
      id: cat.id,
      label: cat.id === 'all' ? 'All' : cat.label,
    }));

    const existingLabels = new Set(baseItems.map((item) => item.label.toLowerCase()));
    const seenIndustries = new Set<string>();

    for (const project of allProjects) {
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
  }, [allProjects]);

  const stackedProjects = useMemo(() => {
    if (activeFilterId === 'all') {
      const featured = allProjects.filter((p) => p.featured);
      return (featured.length > 0 ? featured : projects ? allProjects : getFeaturedPortfolioProjects(6)).slice(0, 6);
    }
    if (activeFilterId.startsWith(INDUSTRY_PREFIX)) {
      const targetIndustry = activeFilterId.slice(INDUSTRY_PREFIX.length).toLowerCase();
      return allProjects
        .filter((p) => p.clientType?.trim().toLowerCase() === targetIndustry)
        .slice(0, 6);
    }
    return allProjects.filter((p) => p.category === activeFilterId).slice(0, 6);
  }, [activeFilterId, allProjects, projects]);

  const browseHref =
    activeFilterId === 'all'
      ? '/portfolio'
      : `/portfolio?category=${encodeURIComponent(activeFilterId)}`;

  return (
    <section
      aria-label="Our Work"
      className="bg-white pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px] dark:bg-black">
      <div className="main-container">
        {/* Split Section Header (RevealAnimation kept above the sticky deck) */}
        <RevealAnimation delay={0.1}>
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:mb-10">
            <h2 className="text-secondary dark:text-accent font-medium">Our Work</h2>

            <div className="shrink-0">
              <ButtonWithIcon href={browseHref} label="Browse Full Portfolio" />
            </div>
          </div>
        </RevealAnimation>

        {/* Cloned PrebuiltUI Category Filter Buttons */}
        <TemplateCategoryFilter
          items={categoryItems}
          activeCategory={activeFilterId}
          onCategoryChange={setActiveFilterId}
          initialVisibleCount={7}
          align="start"
          className="mt-0 mb-8 lg:mb-10"
        />

        {/* Sticky Scroll-Stacking Portfolio Deck using Cloned TemplateCard */}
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
