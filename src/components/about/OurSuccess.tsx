import { projectAchievements } from '@/data/achievements';
import type { AboutSuccessContent } from '@/lib/data/types';
import RevealAnimation from '../animation/RevealAnimation';
import OurAchievements from '../shared/OurAchievements';

const OurSuccess = ({ data }: { data?: AboutSuccessContent | null }) => {
  const heading = data?.heading || 'Over a decade of experience in this field.';
  const description =
    data?.description ||
    'Every project is engineered from business analysis through continuous optimization—combining modern web platforms, mobile engineering, SQA hardening, and verified ad attribution.';

  const achievements =
    data?.counters && data.counters.length > 0
      ? projectAchievements.map((item, idx) => ({
          ...item,
          number: data.counters[idx]?.value ?? item.number,
          suffix: data.counters[idx]?.suffix ?? item.suffix,
          label: data.counters[idx]?.label ?? item.label,
        }))
      : projectAchievements;

  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
      <div className="main-container">
        <div className="mb-14 space-y-3 text-center md:mb-[70px]">
          <RevealAnimation delay={0.2}>
            <h2>{heading}</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <p className="mx-auto max-w-[744px]">{description}</p>
          </RevealAnimation>
        </div>
        <OurAchievements achievements={achievements} />
      </div>
    </section>
  );
};
OurSuccess.displayName = 'OurSuccess';
export default OurSuccess;
