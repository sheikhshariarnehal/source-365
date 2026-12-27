'use client';

import type { HomeProcessContent } from '@/lib/data/types';
import { DEFAULT_HOME_PROCESS } from '@/lib/home/defaults';
import { getLucideIcon } from '@/lib/home/icon-registry';
import { cn } from '@/utils/cn';
import { Check } from 'lucide-react';
import { useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

const Steps = ({ data }: { data?: HomeProcessContent | null }) => {
  const section = {
    ...DEFAULT_HOME_PROCESS,
    ...(data ?? {}),
    steps: data?.steps && data.steps.length > 0 ? data.steps : DEFAULT_HOME_PROCESS.steps,
  };

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const safeIndex = Math.min(activeIndex, section.steps.length - 1);
  const totalSteps = section.steps.length;
  const totalFormatted = String(totalSteps).padStart(2, '0');
  const progressPercent = Math.round(((safeIndex + 1) / totalSteps) * 100);

  return (
    <RevealAnimation delay={0.1}>
      <section
        className="bg-white pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px] dark:bg-black"
        aria-label={section.heading}>
        <div className="main-container">
          {/* Header + Live Phase Progress Indicator */}
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-12">
            <RevealAnimation delay={0.15}>
              <h2 className="text-secondary dark:text-accent font-medium max-w-[600px] text-balance">
                {section.heading}
              </h2>
            </RevealAnimation>

            {/* Interactive Phase Readout */}
            <div className="flex items-center gap-3 text-tagline-2 text-secondary/70 dark:text-accent/70">
              <span className="font-medium tabular-nums text-primary-600 dark:text-primary-400">
                {section.steps[safeIndex].step_number} / {totalFormatted}
              </span>
              <span aria-hidden="true" className="text-stroke-3 dark:text-stroke-6">
                &middot;
              </span>
              <span className="font-medium text-secondary dark:text-accent">
                {section.steps[safeIndex].handoff}
              </span>
            </div>
          </div>

          {/* Connected Pipeline Rail (Desktop) */}
          <div aria-hidden="true" className="relative mb-6 hidden lg:block">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-stroke-2 dark:bg-stroke-6">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full rounded-full bg-primary-600 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-primary-400"
              />
            </div>
          </div>

          {/* Responsive Interactive Process Grid */}
          <div
            role="tablist"
            aria-label="Growth process phases"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {section.steps.map((process, index) => {
              const Icon = getLucideIcon(process.icon);
              const isActive = index === safeIndex;
              const isReached = index <= safeIndex;
              const isCompleted = index < safeIndex;

              return (
                <RevealAnimation key={process.id} delay={0.18 + index * 0.06}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      'group flex h-full w-full cursor-pointer flex-col rounded-[20px] bg-background-2 p-7 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-primary-500 motion-reduce:transition-none motion-reduce:transform-none dark:bg-background-8',
                      isActive
                        ? '-translate-y-1 ring-1 ring-primary-500/40 dark:ring-primary-400/45'
                        : 'hover:-translate-y-0.5',
                    )}>
                    {/* Top Row: Phase Icon + Step Counter */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          'flex size-10 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none',
                          isActive
                            ? 'bg-secondary text-white scale-105 dark:bg-accent dark:text-secondary'
                            : isCompleted
                              ? 'bg-primary-100 text-primary-700 dark:bg-primary-500/20 dark:text-primary-300'
                              : 'bg-white text-secondary/75 dark:bg-background-7 dark:text-accent/75',
                        )}>
                        <Icon className="size-[18px]" />
                      </span>

                      <span
                        className={cn(
                          'text-tagline-3 inline-flex items-center gap-1.5 font-medium tracking-[0.12em] tabular-nums transition-colors duration-300',
                          isReached
                            ? 'text-primary-600 dark:text-primary-400'
                            : 'text-secondary/45 dark:text-accent/45',
                        )}>
                        {isCompleted && <Check className="size-3.5 stroke-[2.5]" />}
                        <span>{process.step_number}</span>
                      </span>
                    </div>

                    {/* Step Title */}
                    <h3
                      className={cn(
                        'text-heading-5 mt-6 font-semibold transition-colors duration-300',
                        isActive
                          ? 'text-primary-600 dark:text-primary-400'
                          : 'text-secondary dark:text-accent',
                      )}>
                      {process.title}
                    </h3>

                    {/* Step Description */}
                    <p className="mt-2.5 flex-1 leading-relaxed text-secondary/70 dark:text-accent/70">
                      {process.description}
                    </p>

                    {/* Deliverable & Handoff Footer */}
                    <div className="mt-6 border-t border-stroke-2/80 pt-4 dark:border-stroke-6/80">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-tagline-3 font-medium text-secondary/80 dark:text-accent/80">
                          {process.deliverable}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'size-2 shrink-0 rounded-full transition-all duration-300',
                            isActive
                              ? 'scale-110 bg-primary-600 dark:bg-primary-400'
                              : isCompleted
                                ? 'bg-primary-500/50 dark:bg-primary-400/50'
                                : 'bg-stroke-3 dark:bg-stroke-6',
                          )}
                        />
                      </div>
                    </div>
                  </button>
                </RevealAnimation>
              );
            })}
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default Steps;
