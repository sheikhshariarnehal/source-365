import AboutCTA from '@/components/about/CTA';
import OurMission from '@/components/about/OurMission';
import OurSuccess from '@/components/about/OurSuccess';
import Reviews from '@/components/about/Reviews';
import Team from '@/components/about/Team';
import VisionStatement from '@/components/about/VisionStatement';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import {
  getAboutMissionSection,
  getAboutSuccessSection,
  getAboutVisionSection,
  getAboutWhyChooseSection,
  getPublishedClientReviews,
  getPublishedTeamMembers,
} from '@/lib/data/public';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'About Us — SOURCE 365',
  description:
    'Learn about Source 365, our mission, digital solutions philosophy, and how we empower entrepreneurs and businesses.',
};

const AboutPage = async () => {
  const [vision, mission, success, whyChoose, members, reviews] = await Promise.all([
    getAboutVisionSection(),
    getAboutMissionSection(),
    getAboutSuccessSection(),
    getAboutWhyChooseSection(),
    getPublishedTeamMembers(),
    getPublishedClientReviews(),
  ]);

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <VisionStatement data={vision} />
      <OurMission data={mission} />
      <OurSuccess data={success} />
      <WhyChooseUs data={whyChoose} />
      <Team members={members} />
      <Reviews reviews={reviews} />
      <AboutCTA />
    </main>
  );
};

export default AboutPage;
