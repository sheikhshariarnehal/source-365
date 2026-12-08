import PortfolioDetailView from '@/components/portfolio/PortfolioDetailView';
import CTA from '@/components/shared/cta/CTA';
import { getPortfolioProjectBySlug, getPublishedPortfolioProjects } from '@/lib/data/public';
import { mapPortfolioRow } from '@/lib/data/types';
import { generateMetadata as buildMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

interface PortfolioSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const rows = await getPublishedPortfolioProjects();
  return rows.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PortfolioSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const row = await getPortfolioProjectBySlug(slug);
  if (!row) {
    return buildMetadata('Project Not Found || Source 365');
  }
  return buildMetadata(
    `${row.title} || Source 365 Portfolio`,
    row.summary,
    `https://source365.org/portfolio/${row.slug}`,
  );
}

async function PortfolioDetailContent({ slug }: { slug: string }) {
  const [row, allRows] = await Promise.all([
    getPortfolioProjectBySlug(slug),
    getPublishedPortfolioProjects(),
  ]);

  if (!row) {
    notFound();
  }

  const mappedAll = allRows.map(mapPortfolioRow);
  const currentIndex = Math.max(0, mappedAll.findIndex((p) => p.slug === row.slug));
  const totalProjects = mappedAll.length || 1;
  const previousProject = mappedAll[(currentIndex - 1 + totalProjects) % totalProjects] || mapPortfolioRow(row);
  const nextProject = mappedAll[(currentIndex + 1) % totalProjects] || mapPortfolioRow(row);

  return (
    <PortfolioDetailView
      project={mapPortfolioRow(row)}
      previousProject={previousProject}
      nextProject={nextProject}
      currentIndex={currentIndex}
      totalProjects={totalProjects}
    />
  );
}

export default async function PortfolioDetailPage({ params }: PortfolioSlugPageProps) {
  const { slug } = await params;

  return (
    <main className="min-h-screen bg-background-3 dark:bg-background-7">
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <PortfolioDetailContent slug={slug} />
      </Suspense>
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
