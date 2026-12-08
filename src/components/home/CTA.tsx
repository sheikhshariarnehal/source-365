'use client';

import RevealAnimation from '../animation/RevealAnimation';
import { ButtonWithIcon } from '../ui/button/ButtonWithIcon';

const CTA = () => {
  return (
    <RevealAnimation delay={0.1}>
      <section className="border-t border-stroke-1/60 dark:border-stroke-7/60 bg-white dark:bg-black pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
        <div className="main-container">
          <div className="mx-auto max-w-[720px] text-center">
            <RevealAnimation delay={0.15}>
              <h2 className="mb-4 text-secondary dark:text-accent font-medium text-balance">
                Ready to scale with one accountable team?
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.25}>
              <p className="mb-8 text-secondary/70 dark:text-accent/70 leading-relaxed text-balance">
                Talk to our team about IT Services, our Boosting Service, or a full Growth Program with a dedicated Key Account Manager.
              </p>
            </RevealAnimation>
            <RevealAnimation delay={0.35}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <ButtonWithIcon
                  href="/contact-us"
                  label="Book a Free Consultation"
                  aria-label="Book a free consultation with Source 365"
                />
                <a
                  href="https://wa.me/8801931623820?text=Hello%20Source%20365%2C%20I%20would%20like%20to%20schedule%20a%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Source 365 on WhatsApp (opens in a new tab)"
                  className="inline-flex items-center justify-center rounded-full border border-stroke-1 dark:border-stroke-7 bg-background-2 dark:bg-background-8 px-6 py-3.5 text-sm font-medium text-secondary dark:text-accent transition-colors hover:border-primary-500/40 hover:text-primary-600 dark:hover:border-primary-400/40 dark:hover:text-primary-400 focus-visible:outline-2 focus-visible:outline-primary-500">
                  Chat on WhatsApp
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
