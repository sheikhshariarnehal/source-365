'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import RevealAnimation from '@/components/animation/RevealAnimation';
import type { BusinessFaqContent, FaqItemRow } from '@/lib/data/types';
import { DEFAULT_BUSINESS_FAQ } from '@/lib/business-scale-up/defaults';

export default function FaqSection({ data, items = [] }: { data?: BusinessFaqContent | null; items?: FaqItemRow[] }) {
  const section = { ...DEFAULT_BUSINESS_FAQ, ...(data ?? {}) };
  if (!section.is_visible || items.length === 0) {return null;}
  return <section className="py-20 md:py-28" id="faq"><div className="main-container"><div className="mx-auto mb-12 max-w-[720px] space-y-3.5 text-center md:mb-14"><RevealAnimation delay={0.1}><span className="inline-flex rounded-full border border-stroke-2 bg-white/70 px-4 py-1.5 text-xs text-secondary/75 shadow-2xs dark:border-stroke-6 dark:bg-background-7 dark:text-accent/75">{section.badge}</span></RevealAnimation><RevealAnimation delay={0.2}><h2 className="text-balance text-3xl font-bold leading-[1.15] tracking-tight text-secondary sm:text-4xl md:text-[46px] dark:text-accent">{section.heading}</h2></RevealAnimation><p className="mx-auto max-w-[520px] text-sm leading-relaxed text-secondary/60 md:text-base dark:text-accent/60">{section.description}</p></div><Accordion className="mx-auto w-full max-w-[800px] space-y-3" defaultValue={items[0]?.id} enableScrollAnimation animationDelay={0.05}>{items.map((faq) => <AccordionItem key={faq.id} value={faq.id} className="rounded-2xl border border-stroke-2 bg-white px-6 shadow-2xs dark:border-stroke-6 dark:bg-background-7 sm:px-7"><AccordionTrigger value={faq.id} className="flex w-full cursor-pointer items-center justify-between py-5 text-left text-base font-semibold tracking-tight text-secondary dark:text-accent" titleClassName="pr-5 leading-snug">{faq.question}</AccordionTrigger><AccordionContent value={faq.id} className="pb-6 pt-0 text-sm leading-relaxed text-secondary/70 dark:text-accent/70">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>;
}
