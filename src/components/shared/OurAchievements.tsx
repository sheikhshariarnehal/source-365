import { cn } from '@/utils/cn';
import { ComponentType } from 'react';
import NumberAnimation from '../animation/NumberAnimation';
import RevealAnimation from '../animation/RevealAnimation';

// Define the achievement item interface
interface AchievementItem {
  id?: string;
  icon: ComponentType<{ className?: string }>;
  number: number;
  suffix?: string;
  label: string;
  bgColor: string;
  speed?: number;
  interval?: number;
  rooms?: number;
  space?: number;
}

// Define the component props
interface OurAchievementsProps {
  achievements: AchievementItem[];
  defaultClassName?: string;
  delay?: number;
  instant?: boolean;
  className?: string;
}

const OurAchievements = ({
  achievements,
  defaultClassName = 'bg-secondary dark:bg-background-6 text-white rounded-[20px] py-6 opacity-0',
  delay = 0.9,
  instant = true,
  className,
}: OurAchievementsProps) => {
  return (
    <RevealAnimation delay={delay} instant={instant}>
      <div className={cn(defaultClassName, className)}>
        <div className="flex flex-col items-stretch md:flex-row md:items-center">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className={`not-last:border-white/15 flex w-full flex-col items-center justify-center gap-4 px-5 py-6 text-center max-md:border-b md:flex-1 md:gap-5 md:px-6 md:py-[22px] md:not-last:border-r ${
                index === achievements.length - 1 ? 'border-b-0 md:not-last:border-r-0' : ''
              }`}>
              <div className={`${achievement.bgColor} text-secondary w-fit rounded-full px-7 py-3.5`}>
                <achievement.icon />
              </div>
              <h6 className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-white">
                <div className="font-inherit flex items-center text-white tabular-nums">
                  <NumberAnimation
                    number={achievement.number}
                    speed={Math.min(achievement.speed || 900, 900)}
                    interval={100}
                    space={achievement.space || 12}
                    rooms={achievement.rooms || 2}>
                    <span className="font-inherit">{achievement.suffix || ''}</span>
                  </NumberAnimation>
                </div>
                <span>{achievement.label}</span>
              </h6>
            </div>
          ))}
        </div>
      </div>
    </RevealAnimation>
  );
};

export default OurAchievements;
