'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { Compass, Rocket, SearchCheck, TrendingUp } from 'lucide-react';

const highlights = [
  {
    step: 'Step 01',
    title: 'BUSINESS ANALYSIS',
    tagline: 'Audit & Opportunity Map',
    desc: 'Deep-dive audit of your business model, market landscape, competitors, and current digital funnel to uncover growth gaps.',
    icon: SearchCheck,
  },
  {
    step: 'Step 02',
    title: 'BUILD STRATEGY',
    tagline: 'Funnel & Tracking Blueprint',
    desc: 'Custom growth roadmap combining market research, funnel architecture, content guidelines, and Server-Side Tracking setup.',
    icon: Compass,
  },
  {
    step: 'Step 03',
    title: 'EXECUTION',
    tagline: 'Engineering & Campaign Launch',
    desc: 'End-to-end delivery across custom web and app development, creative production, SQA testing, and targeted ad campaigns.',
    icon: Rocket,
  },
  {
    step: 'Step 04',
    title: 'MONITORING & SCALE',
    tagline: 'Daily Oversight & Scaling',
    desc: 'Daily campaign oversight by a dedicated Key Account Manager with 7, 15, and 30-day performance reports to scale winning channels.',
    icon: TrendingUp,
  },
];

export default function TacticalHighlights() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {highlights.map((item, idx) => {
        const Icon = item.icon;
        return (
          <RevealAnimation key={item.title} delay={0.08 * (idx + 1)}>
            <div className="group rounded-xl border border-stroke-2 dark:border-stroke-6 bg-white dark:bg-background-7 p-6 shadow-xs hover:shadow-md hover:border-stroke-1 transition-all duration-300 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="size-10 rounded-full bg-secondary/5 dark:bg-accent/5 text-secondary dark:text-accent flex items-center justify-center group-hover:text-[#E11D48] transition-colors">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-[11px] font-medium tabular-nums tracking-wide px-2.5 py-0.5 rounded-md bg-background-2 dark:bg-background-8 border border-stroke-2 dark:border-stroke-6 text-secondary/70 dark:text-accent/70">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-secondary dark:text-accent tracking-wider uppercase">
                  {item.title}
                </h3>
                <p className="text-xs font-normal text-secondary/65 dark:text-accent/65 mt-1">
                  {item.tagline}
                </p>
                <p className="text-xs text-secondary/75 dark:text-accent/75 mt-3.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          </RevealAnimation>
        );
      })}
    </div>
  );
}
