import gradient5 from '@public/images/ns-img-497.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import CTA from '../shared/cta/CTA';

const AboutCTA = () => {
  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]" aria-label="cta section wrapper">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="bg-secondary dark:bg-background-8 relative overflow-hidden rounded-[20px] px-6 md:px-10 xl:px-16">
            <RevealAnimation delay={0.1} offset={200}>
              <div className="pointer-events-none absolute -bottom-32 left-7 -z-0 h-[320px] w-[320px] -translate-x-1/2 rotate-[120deg] select-none sm:-bottom-52 sm:h-[600px] sm:w-[600px]">
                <figure>
                  <Image src={gradient5} alt="cta-bg" className="h-full w-full object-cover" />
                </figure>
              </div>
            </RevealAnimation>

            <CTA
              className="py-12 md:py-16 lg:py-20"
              containerClassName="px-0"
              description="Book a strategy consultation with our engineering and growth specialists to map your next phase of measurable growth."
              headingClass="text-accent"
              descriptionClass="text-accent/70"
              ctaHeading="Ready to scale your digital infrastructure?"
              ctaBtnText="Book Consultation"
              btnClass="hover:btn-white"
              inputFieldClass="w-full sm:w-auto flex-1 bg-accent/5 border-0 px-5 py-3 shadow-1 rounded-full min-h-[48px] h-12 placeholder:text-accent/40 placeholder:text-tagline-1 placeholder:font-normal focus:outline-none focus:border focus:border-primary-600 dark:focus:border-primary-400 text-accent font-normal"
              listTextClass="text-accent font-normal text-tagline-3 sm:text-tagline-2"
              checkListVariant="gray"
              checkListData={[
                { id: '1', text: 'Dedicated Key Account Manager' },
                { id: '2', text: '7 / 15 / 30-Day Reporting' },
              ]}
            />
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

AboutCTA.displayName = 'AboutCTA';
export default AboutCTA;
