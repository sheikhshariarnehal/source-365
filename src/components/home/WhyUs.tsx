'use client';

import Image from 'next/image';
import type { HomeWhyUsContent, WhyUsMediaContent } from '@/lib/data/types';
import { DEFAULT_HOME_WHY_US, DEFAULT_WHY_US_MEDIA } from '@/lib/home/defaults';
import { renderServiceIcon } from '@/lib/home/icon-registry';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const WhyUs = ({
  data,
  media,
}: {
  data?: HomeWhyUsContent | null;
  media?: WhyUsMediaContent | null;
}) => {
  const section = {
    ...DEFAULT_HOME_WHY_US,
    ...(data ?? {}),
    features:
      data?.features && data.features.length > 0 ? data.features : DEFAULT_HOME_WHY_US.features,
  };

  const resolvedMedia = {
    ...DEFAULT_WHY_US_MEDIA,
    ...(media ?? {}),
  };

  const leftFeatures = section.features.filter((item) => item.side === 'left');
  const rightFeatures = section.features.filter((item) => item.side === 'right');
  const mediaType =
    resolvedMedia.media_type === 'video' && resolvedMedia.media_url ? 'video' : 'image';
  const mediaUrl = resolvedMedia.media_url || DEFAULT_WHY_US_MEDIA.media_url;
  const posterUrl = resolvedMedia.poster_url || DEFAULT_WHY_US_MEDIA.poster_url;
  const altText = resolvedMedia.alt_text || DEFAULT_WHY_US_MEDIA.alt_text;

  const renderShowcaseMedia = (figureClass: string) => (
    <figure className={figureClass}>
      {mediaType === 'video' ? (
        <video
          src={mediaUrl}
          poster={posterUrl}
          autoPlay
          muted
          loop
          playsInline
          controls
          aria-label={altText}
          className="rounded-2xl object-cover w-full h-auto"
        />
      ) : (
        <Image
          src={mediaUrl}
          alt={altText}
          className="rounded-2xl object-cover w-full h-auto"
          width={480}
          height={400}
        />
      )}
    </figure>
  );

  return (
    <RevealAnimation delay={0.1}>
      <section className="pt-10 pb-10 sm:pt-14 sm:pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
        <div className="main-container px-3.5 sm:px-5">
          <div className="bg-secondary relative z-10 overflow-hidden rounded-2xl sm:rounded-3xl lg:rounded-4xl px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 lg:px-14 lg:py-[42px]">
            <RevealAnimation delay={0.1} direction="right" offset={100}>
              <figure className="pointer-events-none absolute -top-[44%] -right-[120%] -z-10 size-[1060px] -rotate-[290deg] select-none sm:-top-[35%] sm:-right-[100%] sm:-rotate-[260deg] md:-top-[78%] md:-right-[104%] lg:-top-[78%] lg:-right-[74%] xl:-top-[58%] xl:-right-[54%] opacity-50">
                <Image src="/images/ns-img-498.png" alt="gradient" width={1060} height={1060} priority={false} />
              </figure>
            </RevealAnimation>

            <div className="relative z-10 space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-[70px]">
              {/* Header */}
              <div className="space-y-5 sm:space-y-7 text-center md:text-left">
                <div className="space-y-2.5 sm:space-y-3 md:w-full">
                  <RevealAnimation delay={0.2}>
                    <div>
                      {section.badge && (
                        <span className="badge badge-cyan mb-2.5">{section.badge}</span>
                      )}
                      <h2 className="text-accent max-w-[571px] text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-semibold md:font-medium leading-tight mx-auto md:mx-0">
                        {section.heading}
                      </h2>
                    </div>
                  </RevealAnimation>
                  <RevealAnimation delay={0.3}>
                    <p className="text-accent/70 max-w-[520px] text-sm sm:text-base leading-relaxed mx-auto md:mx-0">
                      {section.description}
                    </p>
                  </RevealAnimation>
                </div>
                <RevealAnimation delay={0.4}>
                  <div className="pt-1">
                    <LinkButton
                      href={section.cta_href}
                      className="btn btn-dark btn-md hover:btn-white shadow-lg w-full sm:w-auto inline-flex justify-center items-center">
                      {section.cta_label}
                    </LinkButton>
                  </div>
                </RevealAnimation>
              </div>

              {/* Desktop view (lg and above): 3 columns (Left items, Center Image/Video, Right items) */}
              <div className="hidden lg:flex mx-auto max-w-[1178px] flex-row items-center justify-between gap-x-8">
                <div className="w-full max-w-[300px] xl:max-w-[320px] space-y-8">
                  {leftFeatures.map((feature, index) => (
                    <RevealAnimation key={feature.id} delay={0.5 + index * 0.1} direction="left">
                      <div className="space-y-3">
                        <div className="inline-block overflow-hidden text-accent">
                          {renderServiceIcon(feature.icon_type, feature.icon, 36, 'text-accent')}
                        </div>
                        <div>
                          <h3 className="text-tagline-1 text-accent font-semibold">{feature.title}</h3>
                          <p className="text-tagline-2 text-accent/70 leading-relaxed mt-1">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </RevealAnimation>
                  ))}
                </div>

                <RevealAnimation delay={0.4} offset={100}>
                  {renderShowcaseMedia(
                    'rounded-2xl max-w-[380px] xl:max-w-[460px] shadow-2xl overflow-hidden shrink-0 border border-white/10',
                  )}
                </RevealAnimation>

                <div className="w-full max-w-[300px] xl:max-w-[320px] space-y-8">
                  {rightFeatures.map((feature, index) => (
                    <RevealAnimation key={feature.id} delay={0.5 + index * 0.1} direction="right">
                      <div className="space-y-3">
                        <div className="inline-block overflow-hidden text-accent">
                          {renderServiceIcon(feature.icon_type, feature.icon, 36, 'text-accent')}
                        </div>
                        <div>
                          <h3 className="text-tagline-1 text-accent font-semibold">{feature.title}</h3>
                          <p className="text-tagline-2 text-accent/70 leading-relaxed mt-1">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </RevealAnimation>
                  ))}
                </div>
              </div>

              {/* Mobile & Tablet view (< lg): Visual Hero followed by clean 1 or 2-column cards */}
              <div className="flex flex-col lg:hidden space-y-8 sm:space-y-10">
                <RevealAnimation delay={0.3} offset={50}>
                  {renderShowcaseMedia(
                    'w-full max-w-sm sm:max-w-md mx-auto rounded-2xl shadow-2xl overflow-hidden border border-white/10',
                  )}
                </RevealAnimation>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {section.features.map((feature, index) => (
                    <RevealAnimation key={feature.id} delay={0.1 + index * 0.08}>
                      <div className="h-full rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-start space-y-2.5 transition-colors hover:bg-white/[0.07]">
                        <div className="inline-flex size-10 items-center justify-center rounded-xl bg-white/5 text-accent">
                          {renderServiceIcon(feature.icon_type, feature.icon, 24, 'text-accent')}
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-base text-accent font-semibold tracking-tight">
                            {feature.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-accent/70 leading-relaxed mt-1">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </RevealAnimation>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default WhyUs;
