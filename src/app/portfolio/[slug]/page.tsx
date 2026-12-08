import PortfolioDetailView from '@/components/portfolio/PortfolioDetailView';
import CTA from '@/components/shared/cta/CTA';
import { getAdjacentProjects, getPortfolioBySlug, portfolioProjects } from '@/data/portfolio-data';
import { generateMetadata as buildMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface PortfolioSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PortfolioSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) {
    return buildMetadata('Project Not Found || Source 365');
  }
  return buildMetadata(
    `${project.title} || Source 365 Portfolio`,
    project.summary,
    `https://source365.org/portfolio/${project.slug}`,
  );
}

export default async function PortfolioDetailPage({ params }: PortfolioSlugPageProps) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next, index, total } = getAdjacentProjects(project.slug);

  return (
    <main className="min-h-screen bg-background-3 dark:bg-background-7">
      <PortfolioDetailView
        project={project}
        previousProject={previous}
        nextProject={next}
        currentIndex={index}
        totalProjects={total}
      />
      <CTA
        className="bg-white dark:bg-background-6"
        badgeClass="hidden"
        ctaHeading="Want a similar outcome for your"
        spanText="business?"
        description="Get a free growth consultation covering your website, tracking infrastructure, and campaign roadmap."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Book Free Consultation"
      />
    </main>
  );
}
