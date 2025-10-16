import ServicePage from '@/components/sections/services/ServicePage';
import { Metadata } from 'next';
import { servicedata } from '@/data/ServiceData';

interface ServicePageProps {
  params: { slug: string };
}

// ✅ Corrected generateMetadata
export async function generateMetadata({
  params,
}: {
  params: Promise<ServicePageProps['params']>;
}): Promise<Metadata> {
  const resolvedParams = await params; // <-- await params
  const slug = resolvedParams.slug;

  const service = servicedata.find((s) => String(s.id) === String(slug));

  if (!service) {
    return {
      title: 'Service Not Found | UNILAW Technologies',
    };
  }

  return {
    title: `${service.hero?.title ?? 'Service'} | UNILAW Technologies`,
    description: service.hero?.description ?? 'Explore our comprehensive IT services.',
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: service.hero?.title,
      description: service.hero?.description,
      url: `https://unilawtech.com/services/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: service.hero?.title,
      description: service.hero?.description,
    },
  };
}

export default function Page({ params }: ServicePageProps) {
  return <ServicePage />;
}
