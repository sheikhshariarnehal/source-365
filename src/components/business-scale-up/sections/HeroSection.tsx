'use client';

import Image from 'next/image';
import marketingIllustration from '@public/images/marketing/Digital marketing social media and data analysis.svg';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import type { BusinessHeroContent } from '@/lib/data/types';
import { DEFAULT_BUSINESS_HERO } from '@/lib/business-scale-up/defaults';
import RevealAnimation from '@/components/animation/RevealAnimation';
import { ButtonWithIcon } from '@/components/ui/button/ButtonWithIcon';
import TacticalHighlights from './TacticalHighlights';

const isSvgUrl = (url: string) => url.split('?')[0].toLowerCase().endsWith('.svg');

export default function HeroSection({ data }: { data?: BusinessHeroContent | null }) {
  const section = { ...DEFAULT_BUSINESS_HERO, ...(data ?? {}), badges: data?.badges?.length ? data.badges : DEFAULT_BUSINESS_HERO.badges };
  if (!section.is_visible) {return null;}
  return (
    <section className="relative bg-background-2 pt-32 md:pt-40 lg:pt-44 dark:bg-background-8">
      <div className="main-container relative z-10"><div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-6 text-center lg:col-span-6 lg:text-left">
          <RevealAnimation delay={0.1}><h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-secondary sm:text-5xl lg:text-[48px] xl:text-[56px] dark:text-accent">{section.heading}</h1></RevealAnimation>
          <RevealAnimation delay={0.2}><p className="mx-auto max-w-[540px] text-sm leading-relaxed text-secondary/70 md:text-base lg:mx-0 dark:text-accent/70">{section.description}</p></RevealAnimation>
          <RevealAnimation delay={0.25}><div className="flex flex-wrap justify-center gap-2.5 pt-1 text-xs text-secondary/80 lg:justify-start dark:text-accent/80">{section.badges.map((badge) => <span key={badge} className="flex items-center gap-2 rounded-full border border-stroke-2 bg-white px-3.5 py-1.5 shadow-2xs dark:border-stroke-6 dark:bg-background-7"><CheckCircle2 className="size-3.5 shrink-0" />{badge}</span>)}</div></RevealAnimation>
          <RevealAnimation delay={0.3}><div className="flex flex-wrap justify-center gap-3.5 pt-2 lg:justify-start"><ButtonWithIcon label={section.primary_cta_label} href={section.primary_cta_href} className="bg-secondary text-white dark:bg-white dark:text-secondary" /><a href={section.secondary_cta_href} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-full border border-stroke-2 bg-white px-7 text-sm font-medium text-secondary shadow-2xs transition-all hover:bg-secondary hover:text-white dark:border-stroke-6 dark:bg-background-7 dark:text-accent">{section.secondary_cta_label}</a></div></RevealAnimation>
          <RevealAnimation delay={0.35}><div className="flex items-center justify-center gap-2 pt-1 text-xs text-secondary/60 lg:justify-start dark:text-accent/60"><PhoneCall className="size-3.5" /><span>Hotline:</span><a href={section.phone_href} className="font-semibold text-secondary dark:text-accent">{section.phone_label}</a><span>|</span><a href={section.website_href} target="_blank" rel="noopener noreferrer">{section.website_label}</a></div></RevealAnimation>
        </div>
        <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"><RevealAnimation delay={0.2} direction="left" offset={20} className="w-full"><figure className="mx-auto flex w-full max-w-[660px] items-center justify-center lg:ml-auto lg:mr-0">{section.image_url ? <Image src={section.image_url} alt={section.image_alt} width={660} height={520} className="h-auto w-full object-contain" priority unoptimized={isSvgUrl(section.image_url)} /> : <Image src={marketingIllustration} alt={section.image_alt} priority className="h-auto w-full object-contain" />}</figure></RevealAnimation></div>
      </div></div>
      <div className="relative mt-14 lg:mt-20"><div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-white dark:bg-background-9" /><div className="main-container relative z-10"><TacticalHighlights /></div></div>
    </section>
  );
}
