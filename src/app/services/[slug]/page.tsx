import React from 'react';
import { Metadata } from 'next';
import ServicePage from '@/components/sections/services/ServicePage';


export const metadata: Metadata = {
  title: 'Services | UNILAW Technologies',
  description:
    'Explore comprehensive IT services, including software development, cloud solutions, cybersecurity, and more. We deliver innovative technology solutions to drive your business forward.',
  alternates: {
    canonical: 'https://unilawtech.com/',
  },
};

const page = () => {
  return (
    <div>
      <ServicePage />
    </div>
  );
};

export default page;
