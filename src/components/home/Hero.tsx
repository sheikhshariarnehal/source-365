'use client';

import avatar1 from '@public/images/avatars/avatar-1.jpg';
import avatar2 from '@public/images/avatars/avatar-2.jpg';
import avatar3 from '@public/images/avatars/avatar-3.jpg';
import Image, { StaticImageData } from 'next/image';
import Marquee from '@/components/shared/Marquee';
import type { PartnerLogoRecord } from '@/lib/data/types';
import RevealAnimation from '../animation/RevealAnimation';
import { ButtonWithIcon } from '../ui/button/ButtonWithIcon';
import Link from 'next/link';
import HeroAnimation from './HeroAnimation';

interface AvatarData {
  id: number;
  src: StaticImageData;
  alt: string;
}

interface ClientLogo {
  id: string | number;
  name: string;
  light: string;
  dark: string;
  width: number;
  height: number;
}

const defaultClientLogos: ClientLogo[] = [
  { id: 1, name: 'Mantio', light: '/images/icons/client-logo-1.svg', dark: '/images/icons/client-logo-1-white.svg', width: 144, height: 40 },
  { id: 2, name: 'Acme', light: '/images/icons/client-logo-2.svg', dark: '/images/icons/client-logo-2-white.svg', width: 144, height: 40 },
  { id: 3, name: 'Gopro', light: '/images/icons/client-logo-3.svg', dark: '/images/icons/client-logo-3-white.svg', width: 144, height: 40 },
  { id: 4, name: 'Apple', light: '/images/icons/client-logo-4.svg', dark: '/images/icons/client-logo-4-white.svg', width: 144, height: 40 },
  { id: 5, name: 'Kenio', light: '/images/icons/client-logo-5.svg', dark: '/images/icons/client-logo-5-white.svg', width: 144, height: 40 },
];

const avatarData: AvatarData[] = [
  {
    id: 1,
    src: avatar1,
    alt: 'Avatar 1',
  },
  {
    id: 2,
    src: avatar2,
    alt: 'Avatar 2',
  },
  {
    id: 3,
    src: avatar3,
    alt: 'Avatar 3',
  },
];

const Hero = ({ partnerLogos }: { partnerLogos?: PartnerLogoRecord[] }) => {
  const clientLogos: ClientLogo[] =
    partnerLogos && partnerLogos.length > 0
      ? partnerLogos.map((logo) => ({
          id: logo.id,
          name: logo.name,
          light: logo.light_logo_url,
          dark: logo.dark_logo_url,
          width: 144,
          height: 144,
        }))
      : defaultClientLogos;

  return (
    <RevealAnimation delay={0.1}>
      <section className="relative z-10 overflow-x-clip bg-[url('/images/ns-img-291.png')] bg-cover bg-center bg-no-repeat pt-[120px] pb-12 sm:pt-[128px] sm:pb-14 lg:flex lg:min-h-svh lg:flex-col lg:pt-[116px] lg:pb-8 xl:pt-[124px] xl:pb-10">
        {/* Dark mode background overlay for high contrast readability */}
        <div className="absolute inset-0 -z-10 hidden dark:block bg-[#070B10]/92 pointer-events-none" />

        {/* dot bg  */}
        <figure className="absolute bottom-0 left-1/2 -z-10 h-full w-full max-w-[1362px] -translate-x-1/2 pointer-events-none opacity-55 dark:opacity-20">
          <Image src="/images/ns-img-292.svg" alt="Hero shape" className="h-auto w-full object-contain" width={1362} height={800} priority />
        </figure>

        <div className="main-container z-10 flex w-full flex-col lg:flex-1 lg:justify-between">
          {/* Two-Column Split Layout: Narrative on Left, Ecosystem Diagram on Right */}
          <div className="grid grid-cols-1 items-center gap-10 lg:my-auto lg:grid-cols-12 lg:gap-10 lg:py-8 xl:gap-14 xl:py-10 mb-12 lg:mb-0">
            {/* Left Column: Heading, Subtitle, CTAs, Trust Indicator */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <RevealAnimation delay={0.1} direction="left" offset={30}>
                <h1 className="text-secondary dark:text-accent max-w-[580px] font-semibold tracking-[-0.03em] text-heading-4 sm:text-heading-3 xl:text-heading-2 leading-[1.08] text-balance">
                  Digital Agency for Custom Development &amp; Performance Marketing
                </h1>
              </RevealAnimation>

              <RevealAnimation delay={0.2} direction="left" offset={30}>
                <p className="text-secondary/70 dark:text-accent/70 mt-5 max-w-[540px] text-tagline-1 sm:text-lg leading-[1.6] text-pretty">
                  We engineer high-impact web and mobile applications and execute ROI-driven marketing campaigns that turn traffic into measurable revenue.
                </p>
              </RevealAnimation>

              <RevealAnimation delay={0.3} direction="left" offset={30}>
                <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
                  <ButtonWithIcon
                    href="/contact-us"
                    label="Get Free Growth Consultation"
                    className="h-12 w-full justify-center text-tagline-2 font-medium tracking-[-0.005em] sm:w-auto sm:justify-start"
                  />
                  <Link
                    href="/services"
                    className="inline-flex h-12 w-full items-center justify-center rounded-full border border-stroke-2 bg-white px-6 text-tagline-2 font-medium text-secondary transition-colors duration-200 hover:border-stroke-3 hover:bg-background-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 dark:border-stroke-6 dark:bg-background-7 dark:text-accent dark:hover:border-stroke-7 dark:hover:bg-background-6 sm:w-auto whitespace-nowrap">
                    Explore Our Services
                  </Link>
                </div>
              </RevealAnimation>

              {/* Avatars and Trust Indicator */}
              <RevealAnimation delay={0.4} direction="left" offset={30}>
                <div className="mt-8 flex w-full max-w-[520px] items-center gap-4 border-t border-stroke-2/80 pt-6 dark:border-stroke-6/80">
                  <div className="flex shrink-0 -space-x-2.5">
                    {avatarData.map((avatar) => (
                      <Image
                        key={avatar.id}
                        className="inline-block size-10 rounded-full bg-background-3 object-cover ring-2 ring-white dark:ring-[#070B10]"
                        src={avatar.src}
                        alt={avatar.alt}
                        width={40}
                        height={40}
                      />
                    ))}
                    <div className="inline-flex size-10 items-center justify-center rounded-full border border-primary-200 bg-primary-50 text-tagline-3 font-semibold tabular-nums text-primary-700 ring-2 ring-white dark:border-primary-500/30 dark:bg-primary-500/15 dark:text-primary-400 dark:ring-[#070B10]">
                      365+
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-secondary dark:text-accent text-tagline-2 leading-[1.35] font-semibold tracking-[-0.01em]">
                      Dedicated Growth Partnership
                    </p>
                    <p className="text-secondary/65 dark:text-accent/65 mt-0.5 text-tagline-3 leading-[1.45]">
                      Assigned Key Account Managers &amp; daily campaign monitoring.
                    </p>
                  </div>
                </div>
              </RevealAnimation>
            </div>

            {/* Right Column: Animated Vector Illustration */}
            <div className="lg:col-span-6 w-full flex items-center justify-center lg:justify-end">
              <RevealAnimation delay={0.25} direction="right" offset={40}>
                <HeroAnimation />
              </RevealAnimation>
            </div>
          </div>

          {/* Client Logos Strip Across Full Bottom - Infinite Animated Loop Marquee */}
          <RevealAnimation delay={0.5} instant={true}>
            <div className="relative border-t border-stroke-2/70 pt-7 dark:border-stroke-6/70 lg:pt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <Marquee autoFill speed={32} pauseOnHover={true}>
                <div className="flex items-center gap-5 sm:gap-7 lg:gap-9 pr-5 sm:pr-7 lg:pr-9">
                  {clientLogos.map((logo) => (
                    <figure
                      key={logo.id}
                      title={logo.name}
                      className="flex aspect-square size-16 sm:size-[72px] lg:size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-stroke-2/80 bg-white opacity-90 transition-all duration-300 hover:border-stroke-3 hover:opacity-100 dark:border-stroke-6/80 dark:bg-background-8">
                      <Image
                        src={logo.light}
                        alt={`${logo.name} logo`}
                        className="size-full object-contain dark:hidden"
                        width={logo.width}
                        height={logo.height}
                        unoptimized
                      />
                      <Image
                        src={logo.dark}
                        alt={`${logo.name} logo`}
                        className="hidden size-full object-contain dark:block"
                        width={logo.width}
                        height={logo.height}
                        unoptimized
                      />
                    </figure>
                  ))}
                </div>
              </Marquee>
            </div>
          </RevealAnimation>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default Hero;
