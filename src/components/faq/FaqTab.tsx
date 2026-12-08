import { Fragment } from 'react';
import { TabProvider } from '@/context/TabContext';
import type { FaqCategoryWithItems } from '@/lib/data/types';
import RevealAnimation from '../animation/RevealAnimation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import Tab from '../ui/tab/Tab';
import TabContent from '../ui/tab/TabContent';
import TabList from '../ui/tab/TabList';
import FaqTabContent from './FaqTabContent';
import FaqTabList from './FaqTabList';

const FaqTab = ({ categories }: { categories?: FaqCategoryWithItems[] }) => {
  const hasDynamic = categories && categories.length > 0;

  return (
    <section className="pt-32 pb-[100px] sm:pt-36 md:pt-42 xl:pt-[180px]">
      <div className="main-container">
        <div className="space-y-5 text-center">
          <RevealAnimation delay={0.2}>
            <span className="badge badge-cyan">FAQ</span>
          </RevealAnimation>
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.3}>
              <h2>Commonly asked questions</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="mx-auto max-w-[600px]">
                Find concise answers about Source 365 IT Services, our Business Scale-UP Growth Program, Server-Side
                Tracking, and onboarding timelines.
              </p>
            </RevealAnimation>
          </div>
        </div>
        <RevealAnimation delay={0.5}>
          <div className="py-[70px]">
            <TabProvider defaultValue={0}>
              {hasDynamic ? (
                <Fragment>
                  <TabList variant="desktop">
                    {categories.map((cat, idx) => (
                      <Tab key={cat.id} index={idx} variant="desktop">
                        {cat.title}
                      </Tab>
                    ))}
                  </TabList>
                  <TabList variant="mobile">
                    {categories.map((cat, idx) => (
                      <Tab key={cat.id} index={idx} variant="mobile" className="text-nowrap">
                        {cat.title}
                      </Tab>
                    ))}
                  </TabList>
                  {categories.map((cat, idx) => (
                    <TabContent key={cat.id} index={idx}>
                      <Accordion
                        className="mx-auto w-full max-w-[850px] space-y-4"
                        defaultValue={cat.items[0]?.id}
                        enableScrollAnimation={false}>
                        {cat.items.map((item) => (
                          <AccordionItem
                            className="dark:bg-background-7 rounded-[20px] bg-white px-6 sm:px-8"
                            key={item.id}
                            value={item.id}>
                            <AccordionTrigger
                              titleClassName="flex-1 text-left sm:text-heading-6 text-tagline-1 font-normal text-secondary dark:text-accent"
                              className="flex w-full cursor-pointer items-center justify-between pt-5 pb-5 sm:pt-8 sm:pb-8"
                              value={item.id}
                              iconType="arrow">
                              {item.question}
                            </AccordionTrigger>
                            <AccordionContent value={item.id}>{item.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </TabContent>
                  ))}
                </Fragment>
              ) : (
                <Fragment>
                  <FaqTabList />
                  <FaqTabContent />
                </Fragment>
              )}
            </TabProvider>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default FaqTab;
