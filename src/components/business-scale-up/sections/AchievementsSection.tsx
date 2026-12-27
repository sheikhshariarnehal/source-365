'use client';

import { getLucideIcon } from '@/lib/home/icon-registry';
import type { BusinessResultsContent } from '@/lib/data/types';
import { DEFAULT_BUSINESS_RESULTS } from '@/lib/business-scale-up/defaults';
import RevealAnimation from '@/components/animation/RevealAnimation';

export default function AchievementsSection({ data }: { data?: BusinessResultsContent | null }) {
  const section = { ...DEFAULT_BUSINESS_RESULTS, ...(data ?? {}), cards: data?.cards?.length ? data.cards : DEFAULT_BUSINESS_RESULTS.cards };
  if (!section.is_visible) {return null;}
  return <section className="bg-transparent py-16 md:py-20"><div className="main-container"><div className="mx-auto mb-10 max-w-[720px] space-y-4 text-center md:mb-12"><RevealAnimation delay={0.1}><span className="inline-flex rounded-full border border-stroke-2 bg-white/70 px-4 py-1 text-xs text-secondary/75 dark:border-stroke-6 dark:bg-background-7 dark:text-accent/75">{section.badge}</span></RevealAnimation><RevealAnimation delay={0.2}><h2 className="text-balance text-3xl font-bold leading-[1.14] tracking-tight text-secondary sm:text-4xl md:text-5xl lg:text-[46px] dark:text-accent">{section.heading}</h2></RevealAnimation>{section.description && <p className="text-secondary/65 dark:text-accent/65">{section.description}</p>}</div><RevealAnimation delay={0.3}><div className="overflow-hidden rounded-[28px] border border-stroke-2/80 bg-white shadow-xs dark:border-stroke-6 dark:bg-background-7"><div className="grid grid-cols-1 divide-y divide-stroke-2/70 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">{section.cards.map((card) => { const Icon = getLucideIcon(card.icon); return <div key={card.id} className="flex flex-col items-center p-7 text-center lg:p-9"><div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-secondary/[.04] text-secondary/70 dark:bg-white/[.06] dark:text-accent/80"><Icon className="size-5" /></div><div className="mb-2 flex items-baseline text-3xl font-bold text-secondary sm:text-4xl dark:text-accent"><span>{card.value}</span>{card.suffix && <span className="ml-1 text-lg font-medium">{card.suffix}</span>}</div><h3 className="text-sm font-semibold text-secondary dark:text-accent">{card.label}</h3><p className="mt-1 text-xs text-secondary/60 dark:text-accent/60">{card.sublabel}</p></div>; })}</div></div></RevealAnimation></div></section>;
}
