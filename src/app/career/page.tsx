import DynamicHero from '@/components/common/DynamicHero';
import CareerOpening from '@/components/sections/career/CareerOpening';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Career | UNILAW Technologies',
  description:
    'Explore exciting career opportunities at UNILAW Technologies. Join our team of experts and help shape the future of IT solutions.',
  alternates: {
    canonical: 'https://unilawtech.com/blog',
  },
};

const CareerPage = async () => {
  return (
    <>
      <DynamicHero pathname='/career' />
      <CareerOpening />
    </>
  );
};

export default CareerPage;
