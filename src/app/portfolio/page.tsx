import PortfolioView from '@/components/portfolio/PortfolioView';
import { generateMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = generateMetadata(
  'Portfolio — Web Development, Business Scale-UP & Digital Projects || Source 365',
  'Explore Source 365 portfolio work across Web Development (WordPress, Next.js, MERN), Business Scale-UP & Marketing, Mobile App & SQA, and Brand Design.',
  'https://source365.org/portfolio',
);

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background-3 dark:bg-background-7">
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="size-8 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
          </div>
        }>
        <PortfolioView />
      </Suspense>
    </main>
  );
}
