'use client';

import { PortfolioProject } from '@/data/portfolio-data';
import { cn } from '@/utils/cn';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import Image from 'next/image';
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
        const travelWindow = cachedHeights[i] || 320;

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
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    desktopQuery.addEventListener('change', handleResize);
    reducedMotionQuery.addEventListener('change', scheduleUpdate);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      desktopQuery.removeEventListener('change', handleResize);
      reducedMotionQuery.removeEventListener('change', scheduleUpdate);
      resetTransforms();
    };
  }, [projects]);

  return (
    <div className={cn('w-full', className)}>
      {/* Sticky Cascading Deck */}
      <div className="relative flex flex-col gap-6 md:gap-8">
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
              <article className="group relative overflow-hidden rounded-[20px] border border-stroke-2/50 bg-background-2 shadow-none transition-colors duration-300 dark:border-stroke-6/60 dark:bg-background-8">
                <div className="grid grid-cols-1 md:grid-cols-12 md:items-stretch">
                  {/* Left: Clean Unobstructed Project Visual */}
                  <div className="p-3 pb-0 md:col-span-6 md:p-4 md:pr-0">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="relative block aspect-[16/9] size-full overflow-hidden rounded-[16px] bg-[#0F1219] md:aspect-auto md:min-h-[300px]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        priority={index === 0}
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-103"
                      />
                    </Link>
                  </div>

                  {/* Right: Essential Copy, Tags & Actions (Services.tsx typography) */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6 lg:p-9">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-tagline-2 text-secondary/60 dark:text-accent/60">
                        <span className="truncate">
                          {project.webStackLabel ?? project.categoryLabel} &middot; {project.clientType}
                        </span>
                        <span className="shrink-0 font-medium tabular-nums text-secondary/45 dark:text-accent/45">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="text-heading-5 mt-3 font-semibold text-secondary transition-colors group-hover:text-primary-600 dark:text-accent dark:group-hover:text-primary-400">
                        <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                      </h3>

                      <p className="mt-2.5 line-clamp-2 leading-relaxed text-secondary/70 dark:text-accent/70">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.deliverables.slice(0, 3).map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-white px-3 py-1 text-xs font-normal text-secondary/75 dark:bg-background-7 dark:text-accent/75">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-5 sm:mt-7">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="text-tagline-2 inline-flex items-center gap-2 font-medium text-secondary transition-colors hover:text-primary-600 dark:text-accent dark:hover:text-primary-400">
                        <span>View Walkthrough</span>
                        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-tagline-2 inline-flex items-center gap-1 font-normal text-secondary/70 transition-colors hover:text-secondary dark:text-accent/70 dark:hover:text-accent">
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Dark Closing CTA Banner placed outside the sticky deck so it never overlaps the final pinned card */}
      {closingCta && (
        <div className="relative mt-8 overflow-hidden rounded-[24px] bg-secondary px-6 py-8 text-white shadow-xl sm:px-10 sm:py-10 md:mt-10 dark:border dark:border-stroke-6 dark:bg-[#0D111A]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary-600/25 blur-3xl"
            />
            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-white text-balance">
                  {closingCta.heading}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white/75">
                  {closingCta.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href={closingCta.primaryHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-ns-green px-6 text-sm font-semibold text-secondary transition-all hover:brightness-95 active:scale-95">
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
