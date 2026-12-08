'use client';

import { PortfolioProject } from '@/data/portfolio-data';
import { cn } from '@/utils/cn';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

interface PortfolioDetailViewProps {
  project: PortfolioProject;
  previousProject: PortfolioProject;
  nextProject: PortfolioProject;
  currentIndex: number;
  totalProjects: number;
}

const phaseBarWidths = ['w-1/4', 'w-1/2', 'w-3/4', 'w-full'] as const;

export default function PortfolioDetailView({
  project,
  previousProject,
  nextProject,
  currentIndex,
  totalProjects,
}: PortfolioDetailViewProps) {
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const safeFrameIndex = Math.min(activeFrameIndex, Math.max(0, project.gallery.length - 1));
  const activeFrame = project.gallery[safeFrameIndex] ?? { src: project.image, caption: project.title };

  const handleStepFrame = (delta: -1 | 1) => {
    const count = project.gallery.length;
    if (count <= 1) {
      return;
    }
    setActiveFrameIndex((prev) => (prev + delta + count) % count);
  };

  const whatsappText = encodeURIComponent(
    `Hello Source 365, I viewed "${project.title}" in your portfolio and would like to discuss a similar project.`,
  );

  return (
    <article className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <div className="main-container px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb + Sequential Position */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-secondary/70 dark:text-accent/70">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-secondary dark:hover:text-accent">
              <ArrowLeft className="size-4" />
              <span>All Portfolio</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/portfolio?category=${project.category}`}
              className="transition-colors hover:text-secondary dark:hover:text-accent">
              {project.categoryLabel}
            </Link>
          </div>

          <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold tabular-nums text-secondary shadow-2xs dark:bg-background-8 dark:text-accent">
            Project {String(currentIndex + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
          </span>
        </div>

        {/* Project Hero Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <RevealAnimation delay={0.1}>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.12] text-secondary dark:text-accent text-balance">
                {project.title}
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-secondary/75 dark:text-accent/75">
                {project.summary}
              </p>
            </RevealAnimation>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/contact-us"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-secondary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-600 dark:bg-white dark:text-secondary dark:hover:bg-primary-400">
              <span>Discuss Similar Project</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={`https://wa.me/8801408185323?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-stroke-3 bg-white px-4 text-sm font-semibold text-secondary transition-colors hover:border-secondary dark:border-stroke-6 dark:bg-background-8 dark:text-accent dark:hover:border-accent">
              <MessageCircle className="size-4" />
              <span>WhatsApp</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-stroke-3 bg-white px-4 text-sm font-semibold text-secondary transition-colors hover:border-secondary dark:border-stroke-6 dark:bg-background-8 dark:text-accent dark:hover:border-accent">
                <span>Live Demo</span>
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>

        {/* Metadata Bar */}
        <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-white p-5 shadow-xs sm:grid-cols-4 dark:bg-background-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary/55 dark:text-accent/55">
              Client Sector
            </p>
            <p className="mt-1 text-sm font-semibold text-secondary dark:text-accent">{project.clientType}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary/55 dark:text-accent/55">
              Category
            </p>
            <p className="mt-1 text-sm font-semibold text-secondary dark:text-accent">{project.categoryLabel}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary/55 dark:text-accent/55">
              Focus Area
            </p>
            <p className="mt-1 text-sm font-semibold text-secondary dark:text-accent">
              {project.webStackLabel ?? project.highlight}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary/55 dark:text-accent/55">
              Delivery Model
            </p>
            <p className="mt-1 text-sm font-semibold text-secondary dark:text-accent">4-Phase Growth Process</p>
          </div>
        </div>

        {/* Interactive Visual Gallery Stepper */}
        <div className="mt-8 overflow-hidden rounded-[24px] bg-[#0F1219] shadow-xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              key={safeFrameIndex}
              src={activeFrame.src}
              alt={`${project.title} — ${activeFrame.caption}`}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-4">
              <p className="text-sm sm:text-base font-medium text-white">{activeFrame.caption}</p>
              {project.gallery.length > 1 && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStepFrame(-1)}
                    aria-label="Previous screenshot"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/80">
                    <ChevronLeft className="size-4" />
                  </button>
                  <span className="text-xs font-semibold tabular-nums text-white/90">
                    {safeFrameIndex + 1} / {project.gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepFrame(1)}
                    aria-label="Next screenshot"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/80">
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {project.gallery.length > 1 && (
            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-[#0B0E14] px-5 py-3.5">
              {project.gallery.map((frame, idx) => {
                const isSelected = idx === safeFrameIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveFrameIndex(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      'relative h-14 w-24 cursor-pointer overflow-hidden rounded-lg transition-all',
                      isSelected ? 'ring-2 ring-ns-cyan opacity-100' : 'opacity-55 hover:opacity-90',
                    )}>
                    <Image src={frame.src} alt={frame.caption} fill sizes="96px" className="object-cover" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 4-Phase Step-by-Step Delivery Walkthrough */}
        <section aria-label="Step-by-Step Delivery Walkthrough" className="mt-14 lg:mt-20">
          <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-secondary dark:text-accent">
              Step-by-Step Delivery Walkthrough
            </h2>
            <p className="max-w-md text-sm text-secondary/70 dark:text-accent/70">
              How Source 365 executed this engagement across our four core delivery phases.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {project.steps.map((step, index) => (
              <div
                key={step.phase}
                className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-xs dark:bg-background-8">
                <div className="relative h-[2px] w-full overflow-hidden bg-stroke-2 dark:bg-stroke-6">
                  <div className={cn('absolute left-0 top-0 h-full bg-primary-600 dark:bg-primary-400', phaseBarWidths[index])} />
                </div>
                <span className="mt-4 text-xs font-semibold tracking-[0.12em] tabular-nums text-primary-600 dark:text-primary-400">
                  {step.phase}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-secondary dark:text-accent">{step.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-secondary/75 dark:text-accent/75">
                  {step.summary}
                </p>
                <div className="mt-5 flex items-center gap-2 border-t border-stroke-2/80 pt-3.5 text-xs font-medium text-secondary dark:border-stroke-6/80 dark:text-accent">
                  <CheckCircle2 className="size-3.5 shrink-0 text-primary-600 dark:text-primary-400" />
                  <span>{step.output}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Deliverables & Stack Summary */}
        <section className="mt-12 rounded-2xl bg-white p-6 sm:p-8 shadow-xs dark:bg-background-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-secondary dark:text-accent">Key Deliverables</h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-secondary/80 dark:text-accent/80">
                    <CheckCircle2 className="size-4 shrink-0 text-primary-600 dark:text-primary-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary dark:text-accent">Capabilities &amp; Stack</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-background-3 px-3.5 py-1.5 text-xs font-medium text-secondary dark:bg-background-7 dark:text-accent">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sequential Previous / Next Project Stepper */}
        <nav
          aria-label="Browse previous and next portfolio projects"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href={`/portfolio/${previousProject.slug}`}
            className="group flex flex-col justify-between rounded-2xl bg-white p-6 shadow-xs transition-all hover:shadow-lg dark:bg-background-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary/65 group-hover:text-primary-600 dark:text-accent/65 dark:group-hover:text-primary-400">
              <ChevronLeft className="size-4" />
              <span>Previous Project</span>
            </span>
            <p className="mt-2 text-base sm:text-lg font-semibold text-secondary group-hover:text-primary-600 dark:text-accent dark:group-hover:text-primary-400">
              {previousProject.title}
            </p>
            <span className="mt-1 text-xs text-secondary/60 dark:text-accent/60">
              {previousProject.categoryLabel}
            </span>
          </Link>

          <Link
            href={`/portfolio/${nextProject.slug}`}
            className="group flex flex-col justify-between rounded-2xl bg-white p-6 text-right shadow-xs transition-all hover:shadow-lg dark:bg-background-8">
            <span className="inline-flex items-center justify-end gap-1.5 text-xs font-semibold text-secondary/65 group-hover:text-primary-600 dark:text-accent/65 dark:group-hover:text-primary-400">
              <span>Next Project</span>
              <ChevronRight className="size-4" />
            </span>
            <p className="mt-2 text-base sm:text-lg font-semibold text-secondary group-hover:text-primary-600 dark:text-accent dark:group-hover:text-primary-400">
              {nextProject.title}
            </p>
            <span className="mt-1 text-xs text-secondary/60 dark:text-accent/60">{nextProject.categoryLabel}</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
