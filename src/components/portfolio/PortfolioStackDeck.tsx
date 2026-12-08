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

const STICKY_BASE_TOP = 104;
const STICKY_STEP_OFFSET = 18;
const SCALE_PER_LAYER = 0.032;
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

    const updateStackScale = () => {
      rafId = null;
      if (reducedMotionQuery.matches || !desktopQuery.matches) {
        resetTransforms();
        return;
      }

      const rects = cards.map((card) => card.getBoundingClientRect());
      const heights = cards.map((card) => Math.max(260, card.offsetHeight));

      cards.forEach((card, i) => {
        if (i === cards.length - 1) {
          card.style.transform = 'scale(1)';
          return;
        }

        let coveredDepth = 0;
        const travelWindow = heights[i];

        for (let j = i + 1; j < cards.length; j++) {
          const pinTopJ = STICKY_BASE_TOP + j * STICKY_STEP_OFFSET;
          const dist = rects[j].top - pinTopJ;
          const progress = Math.min(1, Math.max(0, 1 - dist / travelWindow));
          coveredDepth += progress;
        }

        const scale = Math.max(MIN_SCALE, 1 - coveredDepth * SCALE_PER_LAYER);
        card.style.transform = `scale(${scale.toFixed(4)})`;
      });
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateStackScale);
      }
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    desktopQuery.addEventListener('change', scheduleUpdate);
    reducedMotionQuery.addEventListener('change', scheduleUpdate);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      desktopQuery.removeEventListener('change', scheduleUpdate);
      reducedMotionQuery.removeEventListener('change', scheduleUpdate);
      resetTransforms();
    };
  }, [projects]);

  return (
    <div className={cn('mx-auto max-w-[1120px]', className)}>
      {/* Sticky Cascading Deck */}
      <div className="relative flex flex-col gap-6 md:gap-8">
        {projects.map((project, index) => {
          const stickyTop = STICKY_BASE_TOP + index * STICKY_STEP_OFFSET;
          return (
            <div
              key={project.slug}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{
                top: `${stickyTop}px`,
                zIndex: index + 1,
              }}
              className="origin-top will-change-transform md:sticky">
              <article className="group relative overflow-hidden rounded-[24px] border border-stroke-2/90 bg-white shadow-[0_20px_50px_-24px_rgba(16,24,40,0.16)] transition-shadow duration-300 hover:shadow-[0_28px_64px_-22px_rgba(16,24,40,0.22)] dark:border-stroke-6 dark:bg-background-8 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
                <div className="relative grid grid-cols-1 md:grid-cols-12">
                  {/* Left Pane (~45%): Project Visual + Client Context */}
                  <div className="relative flex flex-col justify-between border-b border-stroke-2/80 bg-background-2/60 p-5 sm:p-6 md:col-span-5 md:border-r md:border-b-0 dark:border-stroke-6/80 dark:bg-background-7/50">
                    <div className="mb-3.5 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary/60 dark:text-accent/60">
                        {project.clientType}
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0F1219] shadow-xs">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 44vw"
                        priority={index === 0}
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-104"
                      />
                    </Link>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-stroke-2/70 pt-3 text-xs text-secondary/70 dark:border-stroke-6/70 dark:text-accent/70">
                      <span className="truncate font-medium">{project.highlight}</span>
                      <span className="shrink-0 font-semibold text-secondary/55 dark:text-accent/55">
                        4-Step Delivery
                      </span>
                    </div>
                  </div>

                  {/* Center Circular Connector Arrow (Desktop) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-[41.6667%] z-20 hidden size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-stroke-2 bg-white text-secondary/70 shadow-sm transition-transform duration-300 group-hover:translate-x-[-44%] group-hover:border-primary-400 group-hover:text-primary-600 md:flex dark:border-stroke-6 dark:bg-background-8 dark:text-accent/80 dark:group-hover:border-primary-400 dark:group-hover:text-primary-400">
                    <ArrowRight className="size-4" />
                  </div>

                  {/* Right Pane (~55%): Narrative, Deliverables, Index & Walkthrough Link */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7 md:pl-9 lg:p-9 lg:pl-11">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary-700 dark:bg-primary-500/15 dark:text-primary-300">
                          {project.webStackLabel ?? project.categoryLabel}
                        </span>
                        <span className="text-xs font-semibold tabular-nums text-secondary/45 dark:text-accent/45">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="mt-3.5 text-xl sm:text-2xl lg:text-[26px] font-bold leading-snug tracking-tight text-secondary transition-colors group-hover:text-primary-600 dark:text-accent dark:group-hover:text-primary-400">
                        <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                      </h3>

                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-secondary/75 dark:text-accent/75">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6">
                      {/* Deliverables / Service Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.deliverables.slice(0, 4).map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-stroke-2 bg-background-2 px-2.5 py-1 text-[11px] font-medium text-secondary/80 dark:border-stroke-6 dark:bg-background-7 dark:text-accent/80">
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Bottom Action Row */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stroke-2/80 pt-4 dark:border-stroke-6/80">
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-primary-600 dark:text-accent dark:hover:text-primary-400">
                          <span>View 4-Step Walkthrough</span>
                          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>

                        <span className="text-xs font-medium text-secondary/55 dark:text-accent/55">
                          {project.categoryLabel}
                        </span>
                      </div>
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
