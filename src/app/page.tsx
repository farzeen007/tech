import { Metadata } from 'next';
import HomeHero from '@/components/sections/home/HomeHero';
import HomeServices from '@/components/sections/home/HomeServices';
import HomeTechstack from '@/components/sections/home/HomeTechstack';
import HomeSwiper from '@/components/sections/home/HomeSwiper';
import HomeSubHero from '@/components/sections/home/HomeSubHero';

export const metadata: Metadata = {
  title: 'UNILAW Technologies',
  description:
    'UNILAW Technologies specializes in web and app development, e-commerce solutions, and AI. Get custom solutions to enhance your digital presence and business.',
  alternates: {
    canonical: 'https://unilawtech.com/',
  },
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeSubHero />
      <HomeTechstack />
      <HomeSwiper />
      <HomeServices />
    </>
  );
}
