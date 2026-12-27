'use client';

import type { HomeCtaContent } from '@/lib/data/types';
import { DEFAULT_HOME_CTA } from '@/lib/home/defaults';
import RevealAnimation from '../animation/RevealAnimation';
import { ButtonWithIcon } from '../ui/button/ButtonWithIcon';

const CTA = ({ data }: { data?: HomeCtaContent | null }) => {
  const section = {
    ...DEFAULT_HOME_CTA,
    ...(data ?? {}),
  };

  return (
    <RevealAnimation delay={0.1}>
      <section className="border-t border-stroke-1/60 dark:border-stroke-7/60 bg-white dark:bg-black pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
        <div className="main-container">
          <div className="mx-auto max-w-[720px] text-center">
            <RevealAnimation delay={0.15}>
              <h2 className="mb-4 text-secondary dark:text-accent font-medium text-balance">
                {section.heading}
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.25}>
              <p className="mb-8 text-secondary/70 dark:text-accent/70 leading-relaxed text-balance">
                {section.description}
              </p>
            </RevealAnimation>
            <RevealAnimation delay={0.35}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <ButtonWithIcon
                  href={section.primary_cta_href}
                  label={section.primary_cta_label}
                  aria-label={section.primary_cta_label}
                />
                <a
                  href={section.secondary_cta_href}
                  target={section.secondary_open_new_tab ? '_blank' : undefined}
                  rel={section.secondary_open_new_tab ? 'noopener noreferrer' : undefined}
                  aria-label={
                    section.secondary_open_new_tab
                      ? `${section.secondary_cta_label} (opens in a new tab)`
                      : section.secondary_cta_label
                  }
                  className="inline-flex items-center justify-center rounded-full border border-stroke-1 dark:border-stroke-7 bg-background-2 dark:bg-background-8 px-6 py-3.5 text-sm font-medium text-secondary dark:text-accent transition-colors hover:border-primary-500/40 hover:text-primary-600 dark:hover:border-primary-400/40 dark:hover:text-primary-400 focus-visible:outline-2 focus-visible:outline-primary-500">
                  {section.secondary_cta_label}
                </a>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default CTA;
