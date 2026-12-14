'use client';

import {
  TemplateCard,
  isProjectPremium,
  resolveProjectTechStack,
} from '@/components/templates';
import { PortfolioProject } from '@/data/portfolio-data';
import { cn } from '@/utils/cn';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export interface PortfolioStackCta {
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  secondaryExternal?: boolean;
}

interface PortfolioStackDeckProps {
  projects: PortfolioProject[];
  closingCta?: PortfolioStackCta;
  className?: string;
}

const DESKTOP_BASE_TOP = 104;
const DESKTOP_STEP_OFFSET = 18;
const MOBILE_BASE_TOP = 84;
const MOBILE_STEP_OFFSET = 10;
const DESKTOP_SCALE_PER_LAYER = 0.032;
const MOBILE_SCALE_PER_LAYER = 0.024;
const MIN_SCALE = 0.84;

export default function PortfolioStackDeck({ projects, closingCta, className }: PortfolioStackDeckProps) {
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const cards = cardRefs.current.slice(0, projects.length).filter((el): el is HTMLDivElement => Boolean(el));
    if (cards.length === 0) {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    let rafId: number | null = null;

    const resetTransforms = () => {
      cards.forEach((card) => {
        card.style.transform = '';
      });
    };

    let cachedHeights: number[] = [];

    const syncLayoutMetrics = () => {
      const isDesktop = desktopQuery.matches;
      const baseTop = isDesktop ? DESKTOP_BASE_TOP : MOBILE_BASE_TOP;
      const stepOffset = isDesktop ? DESKTOP_STEP_OFFSET : MOBILE_STEP_OFFSET;

      cards.forEach((card, i) => {
        card.style.top = `${baseTop + i * stepOffset}px`;
      });
      cachedHeights = cards.map((card) => Math.max(240, card.offsetHeight));
    };

    const updateStackScale = () => {
      rafId = null;
      const isDesktop = desktopQuery.matches;
      const baseTop = isDesktop ? DESKTOP_BASE_TOP : MOBILE_BASE_TOP;
      const stepOffset = isDesktop ? DESKTOP_STEP_OFFSET : MOBILE_STEP_OFFSET;
      const scalePerLayer = isDesktop ? DESKTOP_SCALE_PER_LAYER : MOBILE_SCALE_PER_LAYER;

      if (reducedMotionQuery.matches) {
        resetTransforms();
        return;
      }

      const rects = cards.map((card) => card.getBoundingClientRect());

      cards.forEach((card, i) => {
        if (i === cards.length - 1) {
          card.style.transform = 'scale3d(1, 1, 1)';
          return;
        }

        let coveredDepth = 0;
        const travelWindow = cachedHeights[i] || 360;

        for (let j = i + 1; j < cards.length; j++) {
          const pinTopJ = baseTop + j * stepOffset;
          const dist = rects[j].top - pinTopJ;
          const progress = Math.min(1, Math.max(0, 1 - dist / travelWindow));
          coveredDepth += progress;
        }

        const scale = Math.max(MIN_SCALE, 1 - coveredDepth * scalePerLayer);
        const s = scale.toFixed(4);
        card.style.transform = `scale3d(${s}, ${s}, 1)`;
      });
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateStackScale);
      }
    };

    const handleResize = () => {
      syncLayoutMetrics();
      scheduleUpdate();
    };

    syncLayoutMetrics();
    scheduleUpdate();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            cachedHeights = cards.map((card) => Math.max(240, card.offsetHeight));
            scheduleUpdate();
          })
        : null;

    if (resizeObserver) {
      cards.forEach((card) => resizeObserver.observe(card));
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    desktopQuery.addEventListener('change', handleResize);
    reducedMotionQuery.addEventListener('change', scheduleUpdate);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      desktopQuery.removeEventListener('change', handleResize);
      reducedMotionQuery.removeEventListener('change', scheduleUpdate);
      resetTransforms();
    };
  }, [projects]);

  return (
    <div className={cn('w-full', className)}>
      {/* Sticky Cascading Deck with Cloned TemplateCard */}
      <div className="relative flex flex-col gap-8 md:gap-10">
        {projects.map((project, index) => {
          const initialTop = MOBILE_BASE_TOP + index * MOBILE_STEP_OFFSET;
          return (
            <div
              key={project.slug}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{
                top: `${initialTop}px`,
                zIndex: index + 1,
              }}
              className="sticky origin-top will-change-transform">
              <TemplateCard
                title={project.title}
                description={project.summary}
                imageSrc={project.image}
                imageAlt={project.title}
                isPremium={isProjectPremium(project)}
                techStack={resolveProjectTechStack(project)}
                detailsHref={`/portfolio/${project.slug}`}
                detailsLabel="View Details"
                liveDemoHref={project.liveUrl}
                liveDemoLabel="Live Demo"
                className="mt-0 max-w-none border border-zinc-200/80 bg-[#f6f7f8] shadow-[0_-8px_28px_rgba(0,0,0,0.06)] dark:border-zinc-700/70 dark:bg-zinc-800 dark:shadow-[0_-10px_32px_rgba(0,0,0,0.38)]"
              />
            </div>
          );
        })}
      </div>

      {/* Dark Closing CTA Banner placed outside the sticky deck so it never overlaps the final pinned card */}
      {closingCta && (
        <div className="bg-secondary dark:border-stroke-6 relative mt-10 overflow-hidden rounded-[24px] px-6 py-8 text-white shadow-xl sm:px-10 sm:py-10 md:mt-12 dark:border dark:bg-[#0D111A]">
          <div
            aria-hidden="true"
            className="bg-primary-600/25 pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl"
          />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h3 className="text-2xl leading-snug font-bold tracking-tight text-balance text-white sm:text-3xl">
                {closingCta.heading}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed !text-white/75 sm:text-base">
                {closingCta.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href={closingCta.primaryHref}
                className="bg-ns-green text-secondary inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-all hover:brightness-95 active:scale-95">
                <span>{closingCta.primaryLabel}</span>
                <ArrowRight className="size-4" />
              </Link>

              {closingCta.secondaryExternal ? (
                <a
                  href={closingCta.secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20">
                  <MessageCircle className="size-4" />
                  <span>{closingCta.secondaryLabel}</span>
                </a>
              ) : (
                <Link
                  href={closingCta.secondaryHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20">
                  <span>{closingCta.secondaryLabel}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
