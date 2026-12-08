import PortfolioView from '@/components/portfolio/PortfolioView';
import { getPublishedPortfolioProjects } from '@/lib/data/public';
import { mapPortfolioRow } from '@/lib/data/types';
import { generateMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = generateMetadata(
  'Portfolio — Web Development, Business Scale-UP & Digital Projects || Source 365',
  'Explore Source 365 portfolio work across Web Development (WordPress, Next.js, MERN), Business Scale-UP & Marketing, Mobile App & SQA, and Brand Design.',
  'https://source365.org/portfolio',
);

export default async function PortfolioPage() {
  const rows = await getPublishedPortfolioProjects();
  const projects = rows.map(mapPortfolioRow);

  return (
    <main className="min-h-screen bg-white dark:bg-black">
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="size-8 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
          </div>
        }>
        <PortfolioView projects={projects} />
      </Suspense>
    </main>
  );
}
