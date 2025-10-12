import React from 'react';
import { Metadata } from 'next';
import AboutHero from '@/components/sections/about/AboutHero';
import AboutStory from '@/components/sections/about/AboutStory';
import AboutValues from '@/components/sections/about/AboutValues';

export const metadata: Metadata = {
  title: 'About | UNILAW Technologies',
  description:
    'Learn about UNILAW Technologies, our mission, vision, and the values that drive us to deliver innovative IT solutions. Discover our journey and commitment to excellence in technology services.',
  alternates: {
    canonical: 'https://unilawtech.com/about',
  },
};

const About = () => {
  return (
    <div>
      <AboutHero/>
      <AboutStory/>
      <AboutValues/>
    </div>
  );
};

export default About;
