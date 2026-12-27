'use client';

import type { HomeServicesContent } from '@/lib/data/types';
import { DEFAULT_HOME_SERVICES } from '@/lib/home/defaults';
import { renderServiceIcon } from '@/lib/home/icon-registry';
import RevealAnimation from '../animation/RevealAnimation';
import { ButtonWithIcon } from '../ui/button/ButtonWithIcon';
import StackCardItem from '../ui/stack-card/StackCardItem';
import StackCardWrapper from '../ui/stack-card/StackCardWrapper';

const Services = ({ data }: { data?: HomeServicesContent | null }) => {
  const section = {
    ...DEFAULT_HOME_SERVICES,
    ...(data ?? {}),
    items: data?.items && data.items.length > 0 ? data.items : DEFAULT_HOME_SERVICES.items,
  };

  return (
    <RevealAnimation delay={0.1}>
      <section className="pt-14 pb-[220px] sm:pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
        <div className="main-container">
          <div className="flex flex-col items-start justify-center max-md:gap-y-18 md:flex-row md:justify-between md:gap-x-[120px]">
            {/* Left: Intro */}
            <div className="lg:sticky lg:top-28">
              {section.badge && (
                <RevealAnimation delay={0.1}>
                  <span className="badge badge-cyan mb-5">{section.badge}</span>
                </RevealAnimation>
              )}
              <div className="mb-14 space-y-3 md:max-w-[595px]">
                <RevealAnimation delay={0.2}>
                  <h2 className="text-secondary dark:text-accent font-medium">{section.heading}</h2>
                </RevealAnimation>
                <RevealAnimation delay={0.3}>
                  <p className="max-w-[512px] text-secondary/70 dark:text-accent/70 leading-relaxed">
                    {section.description}
                  </p>
                </RevealAnimation>
              </div>
              <RevealAnimation delay={0.4}>
                <div>
                  <ButtonWithIcon href={section.cta_href} label={section.cta_label} />
                </div>
              </RevealAnimation>
            </div>

            {/* Right: Interactive Stacked Cards */}
            <StackCardWrapper topOffset="13vh" gap="20px" initDelay={100} className="w-full max-w-xl">
              {section.items.map((service) => (
                <StackCardItem key={service.id}>
                  <div className="bg-background-2 dark:bg-background-8 relative z-0 min-h-[170px] w-full space-y-4 overflow-hidden rounded-[20px] p-8 border-none shadow-none">
                    <div className="inline-block text-secondary dark:text-accent">
                      {renderServiceIcon(
                        service.icon_type,
                        service.icon,
                        52,
                        'text-secondary dark:text-accent',
                      )}
                    </div>
                    <div>
                      <h3 className="text-heading-5 text-secondary dark:text-accent font-semibold">
                        {service.title}
                      </h3>
                      <p className="text-secondary/70 dark:text-accent/70 mt-1 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </StackCardItem>
              ))}
            </StackCardWrapper>
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default Services;
