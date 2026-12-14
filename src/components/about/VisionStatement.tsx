import type { AboutVisionContent } from '@/lib/data/types';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';

const VisionStatement = ({ data }: { data?: AboutVisionContent | null }) => {
  const badge = data?.badge || 'About Source 365';
  const heading = data?.heading || 'We are building extraordinary digital experiences.';
  const description =
    data?.description ||
    'Source 365 is a full-spectrum digital solutions agency offering end-to-end IT Services, Business Scale-UP Growth Programs, and strategic Business Solutions for modern brands.';
  const [img1, img2, img3] = data?.gallery_images ?? [
    '/images/ns-img-353.png',
    '/images/ns-img-354.png',
    '/images/ns-img-355.png',
  ];

  return (
    <section className="pt-28 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]">
      <div className="main-container space-y-10 md:space-y-14">
        <div className="mx-auto max-w-[780px] space-y-3 text-center">
          <RevealAnimation delay={0.2}>
            <span className="badge badge-cyan mb-5">{badge}</span>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <h1 className="text-heading-2 font-medium text-secondary dark:text-accent">{heading}</h1>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="text-secondary/70 dark:text-accent/70 text-base leading-relaxed">{description}</p>
          </RevealAnimation>
        </div>
        <article className="grid grid-cols-12 justify-center gap-6 md:gap-8">
          <div className="col-span-12 space-y-6 md:col-span-6 md:space-y-8">
            <RevealAnimation delay={0.5} instant>
              <figure className="max-w-[630px] overflow-hidden rounded-[20px] max-md:max-h-[240px]">
                <Image src={img1} alt="Source 365 collaboration" width={630} height={324} className="h-full w-full object-cover" />
              </figure>
            </RevealAnimation>
            <RevealAnimation delay={0.6} instant>
              <figure className="max-w-[630px] overflow-hidden rounded-[20px] max-md:max-h-[240px]">
                <Image src={img2} alt="Source 365 engineering workflow" width={630} height={324} className="h-full w-full object-cover" />
              </figure>
            </RevealAnimation>
          </div>
          <RevealAnimation delay={0.7} instant>
            <figure className="col-span-12 max-w-[630px] overflow-hidden rounded-[20px] max-md:max-h-[300px] md:col-span-6">
              <Image src={img3} alt="Source 365 digital strategy" width={630} height={680} className="h-full w-full object-cover" />
            </figure>
          </RevealAnimation>
        </article>
      </div>
    </section>
  );
};

VisionStatement.displayName = 'VisionStatement';
export default VisionStatement;
