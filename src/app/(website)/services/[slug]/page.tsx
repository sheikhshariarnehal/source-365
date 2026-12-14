import Contents from '@/components/service-details/Contents';
import CTA from '@/components/shared/cta/CTA';
import { defaultMetadata } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import { Metadata } from 'next';

export async function generateStaticParams() {
  const services = getMarkDownData('src/data/services');
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const service = getMarkDownContent('src/data/services/', slug);
    const title = typeof service.data?.title === 'string' ? service.data.title : 'IT Services';
    const description =
      typeof service.data?.description === 'string' ? service.data.description : defaultMetadata.description;

    return {
      ...defaultMetadata,
      title: `${title} — SOURCE 365`,
      description,
    };
  } catch {
    return {
      ...defaultMetadata,
      title: 'IT Services — SOURCE 365',
    };
  }
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params).slug;

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <Contents slug={slug} />
      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="hidden"
        ctaHeading="Build a complete website using the"
        spanText="assistance"
        description="Start your free trial today and see your ideas come to life easily and creatively."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Get started"
      />
    </main>
  );
};

export default page;
