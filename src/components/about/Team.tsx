import type { TeamMemberRow } from '@/lib/data/types';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import SocialIcon, { Platform } from '../shared/SocialIcon';
import LinkButton from '../ui/button/LinkButton';

const fallbackTeamMembers = [
  {
    name: 'Arifur Rahman',
    role: 'Head of Engineering',
    location: 'Dhaka, Bangladesh',
    image: '/images/ns-avatar-2.png',
    social: {
      linkedin: 'https://www.linkedin.com/company/source365',
      github: 'https://github.com',
    },
  },
];

const Team = ({ members }: { members?: TeamMemberRow[] }) => {
  const displayMembers =
    members && members.length > 0
      ? members.map((m) => ({
          name: m.name,
          role: m.role,
          location: m.location,
          image: m.avatar_url,
          social: {
            facebook: m.social_links?.facebook,
            dribble: m.social_links?.dribbble,
            github: m.social_links?.github,
            linkedin: m.social_links?.linkedin,
          },
        }))
      : fallbackTeamMembers;

  return (
    <section className="bg-background-3 dark:bg-background-7 pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
      <div className="main-container">
        <div>
          {/* team heading section   */}
          <div className="mx-auto mb-10 max-w-[620px] text-center md:mb-14 md:w-full">
            {/* badge  */}
            <RevealAnimation delay={0.1}>
              <span className="badge badge-cyan mb-5">Our team</span>
            </RevealAnimation>
            {/* heading  */}
            <RevealAnimation delay={0.2}>
              <h2 className="mb-3">Our innovative, dynamic, and talented team</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p>
                Dedicated engineers, designers, and growth strategists collaborating to build scalable products and
                measurable campaigns.
              </p>
            </RevealAnimation>
          </div>
          {/* team members  */}
          <div className="mb-10 grid grid-cols-1 items-start justify-center gap-8 sm:grid-cols-2 md:mb-14 xl:grid-cols-4">
            {displayMembers.map((member, index) => (
              <RevealAnimation key={member.name} delay={0.2 + index * 0.08}>
                <div className="mx-auto w-full max-w-[298px] space-y-6">
                  {/* team member image */}
                  <figure className="mx-auto flex size-[156px] items-center justify-center overflow-hidden rounded-full bg-[#d5dbe3]">
                    <Image
                      src={member.image}
                      className="size-full object-cover"
                      alt={`${member.name} portrait`}
                      loading="lazy"
                      width={156}
                      height={156}
                      quality={90}
                    />
                  </figure>

                  {/* team member info */}
                  <div className="space-y-5">
                    <div className="text-center">
                      <h3 className="text-heading-5">{member.name}</h3>
                      <p className="text-tagline-2 font-medium text-primary-600 dark:text-primary-400">{member.role}</p>
                      <p className="text-tagline-3 text-secondary/60 dark:text-accent/60">{member.location}</p>
                    </div>

                    {/* social links */}
                    <div className="flex items-center justify-center gap-2.5">
                      {['facebook', 'dribble', 'github', 'linkedin'].map((platform) => {
                        const href = member.social[platform as keyof typeof member.social];
                        if (!href) {
                          return null;
                        }
                        return (
                          <Link
                            key={platform}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group border-secondary/10 dark:border-accent/10 hover:bg-primary-500 hover:border-primary-500 flex size-11 items-center justify-center rounded-full border p-2.5 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 hover:shadow-lg"
                            aria-label={`Follow ${member.name} on ${platform}`}>
                            <span>
                              <SocialIcon platform={platform as Platform} />
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </RevealAnimation>
            ))}
          </div>
          {/* team btn  */}
          <RevealAnimation delay={0.8}>
            <div className="flex items-center justify-center">
              <LinkButton
                href="/team"
                className="btn btn-md btn-secondary hover:btn-primary dark:btn-accent mx-auto flex min-h-[44px] w-full items-center justify-center sm:inline-flex sm:w-auto">
                View all members
              </LinkButton>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

Team.displayName = 'Team';
export default Team;
