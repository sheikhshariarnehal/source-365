'use client';

import Image from 'next/image';
import { Phone } from 'lucide-react';
import type { HomeAuditContent } from '@/lib/data/types';
import { DEFAULT_HOME_AUDIT } from '@/lib/home/defaults';
import RevealAnimation from '../animation/RevealAnimation';
import { ButtonWithIcon } from '../ui/button/ButtonWithIcon';

const Audit = ({ data }: { data?: HomeAuditContent | null }) => {
  const section = {
    ...DEFAULT_HOME_AUDIT,
    ...(data ?? {}),
    checklist:
      data?.checklist && data.checklist.length > 0 ? data.checklist : DEFAULT_HOME_AUDIT.checklist,
  };

  return (
    <RevealAnimation delay={0.1}>
      <section
        className="bg-white dark:bg-black pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]"
        aria-label="Personalized Digital Audit & Scaling Plan">
        <div className="main-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <RevealAnimation delay={0.2}>
                  <h2 className="text-secondary dark:text-accent font-medium text-balance">
                    {section.heading}
                  </h2>
                </RevealAnimation>

                <RevealAnimation delay={0.3}>
                  <p className="text-secondary/70 dark:text-accent/70 leading-relaxed max-w-[520px]">
                    {section.description}
                  </p>
                </RevealAnimation>
              </div>

              {/* Service-style Checklist */}
              <RevealAnimation delay={0.35}>
                <ul className="space-y-4 sm:space-y-5">
                  {section.checklist.map((item) => (
                    <li key={item.id} className="flex items-start gap-3.5">
                      <div className="size-5 shrink-0 mt-1 rounded-full bg-primary-600 text-white dark:bg-primary-500 flex items-center justify-center">
                        <svg
                          width={20}
                          height={20}
                          viewBox="0 0 20 20"
                          fill="none"
                          className="size-5 shrink-0"
                          aria-hidden="true">
                          <rect width={20} height={20} rx={10} className="fill-primary-600 dark:fill-primary-500" />
                          <path
                            d="M9.31661 13.7561L14.7491 8.42144C15.0836 8.0959 15.0836 7.5697 14.7491 7.24416C14.4145 6.91861 13.8736 6.91861 13.539 7.24416L8.7116 11.9901L6.46096 9.78807C6.12636 9.46253 5.58554 9.46253 5.25095 9.78807C4.91635 10.1136 4.91635 10.6398 5.25095 10.9654L8.1066 13.7561C8.27347 13.9184 8.49253 14 8.7116 14C8.93067 14 9.14974 13.9184 9.31661 13.7561Z"
                            className="fill-white"
                          />
                        </svg>
                      </div>
                      <p className="text-sm sm:text-base text-secondary/70 dark:text-accent/70 leading-relaxed">
                        <strong className="font-semibold text-secondary dark:text-accent mr-1.5">
                          {item.title}
                        </strong>
                        <span>{item.description}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </RevealAnimation>

              {/* Call to Action */}
              <RevealAnimation delay={0.4}>
                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <ButtonWithIcon
                    href={section.cta_href}
                    label={section.cta_label}
                    aria-label={section.cta_label}
                  />
                  <a
                    href={section.phone_href}
                    aria-label={section.phone_label}
                    className="group inline-flex items-center gap-2.5 text-sm font-medium text-secondary/70 dark:text-accent/70 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    <div className="flex size-8 items-center justify-center rounded-full border border-stroke-1 bg-background-2 text-secondary/75 group-hover:border-primary-500/40 group-hover:text-primary-600 dark:border-stroke-7 dark:bg-background-8 dark:text-accent/75 dark:group-hover:border-primary-400/40 dark:group-hover:text-primary-400 transition-colors">
                      <Phone size={13} />
                    </div>
                    <span className="tabular-nums tracking-wide">{section.phone_label}</span>
                  </a>
                </div>
              </RevealAnimation>
            </div>

            {/* Right Visual Column */}
            <div className="hidden lg:col-span-6 lg:flex items-center justify-center">
              <RevealAnimation delay={0.4} direction="left">
                <div className="relative flex items-center justify-center w-full max-w-[520px] mx-auto">
                  <div className="absolute inset-4 -z-10 bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.12),transparent_65%)] rounded-full blur-2xl" />
                  <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[460px]">
                    <Image
                      src={section.image_url || DEFAULT_HOME_AUDIT.image_url}
                      alt={section.image_alt || DEFAULT_HOME_AUDIT.image_alt}
                      fill
                      className="object-contain drop-shadow-2xl"
                      sizes="50vw"
                    />
                  </div>
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default Audit;
