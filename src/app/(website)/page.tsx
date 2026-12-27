import AboutOverview from '@/components/home/AboutOverview';
import Audit from '@/components/home/Audit';
import Blog from '@/components/home/Blog';
import CTA from '@/components/home/CTA';
import Hero from '@/components/home/Hero';
import PortfolioSection from '@/components/home/PortfolioSection';
import Services from '@/components/home/Services';
import Steps from '@/components/home/Steps';
import Testimonial from '@/components/home/Testimonial';
import WhyUs from '@/components/home/WhyUs';
import {
  getHomeAuditSection,
  getHomeCtaSection,
  getHomeHeroSection,
  getHomeOverviewSection,
  getHomeProcessSection,
  getHomeServicesSection,
  getHomeWhyUsSection,
  getPartnerLogos,
  getPublishedBlogPosts,
  getPublishedPartnerStories,
  getPublishedPortfolioProjects,
  getWhyUsMediaSection,
} from '@/lib/data/public';
import { mapBlogRow, mapPartnerStoryRow, mapPortfolioRow } from '@/lib/data/types';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'SOURCE 365 — Digital Agency for Custom Development & Performance Marketing',
  description:
    'Premier digital agency delivering high-impact web and mobile engineering alongside ROI-driven marketing campaigns that scale your business.',
};

const HomePage = async () => {
  const [
    partnerLogos,
    portfolioRows,
    homeHero,
    homeServices,
    homeProcess,
    homeOverview,
    homeWhyUs,
    whyUsMedia,
    homeAudit,
    homeCta,
    storyRows,
    blogRows,
  ] = await Promise.all([
    getPartnerLogos(),
    getPublishedPortfolioProjects(),
    getHomeHeroSection(),
    getHomeServicesSection(),
    getHomeProcessSection(),
    getHomeOverviewSection(),
    getHomeWhyUsSection(),
    getWhyUsMediaSection(),
    getHomeAuditSection(),
    getHomeCtaSection(),
    getPublishedPartnerStories(),
    getPublishedBlogPosts(3),
  ]);

  const projects = portfolioRows.map(mapPortfolioRow);
  const stories = storyRows.map(mapPartnerStoryRow);
  const blogs = blogRows.map(mapBlogRow);

  return (
    <main className="bg-white dark:bg-black">
      <Hero partnerLogos={partnerLogos} data={homeHero} />
      <Services data={homeServices} />
      <Steps data={homeProcess} />
      <PortfolioSection projects={projects} />
      <AboutOverview data={homeOverview} />
      <WhyUs data={homeWhyUs} media={whyUsMedia} />
      <Testimonial stories={stories} />
      <Audit data={homeAudit} />
      <Blog blogs={blogs} />
      <CTA data={homeCta} />
    </main>
  );
};

export default HomePage;
