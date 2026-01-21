'use client';

import React, { useState, useMemo, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/common/Button';

interface Service {
  title: string;
  description: string;
  icon: string;
  href: string;
}

const services: Service[] = [
  {
    title: 'Healthcare AI Systems',
    description:
      ' Agentic AI systems that automate clinical workflows, support smarter decisions, enhance care efficiency, compliance, and patient outcomes.',
    icon: '/icons/home/ai-nav.png',
    href: '/services/healthcare-ai-systems',
  },
  {
    title: 'Hospitality AI Systems',
    description:
      'Agentic AI powering intelligent guest experiences, proactive operations, seamless service automation, and scalable performance across properties.',
    icon: '/icons/home/hospitality.png',
    href: '/services/hospitality-ai-systems',
  },
  // {
  //   title: 'AI Product & Services',
  //   description:
  //     'Transform your business with AI-powered software and chatbots designed to make your life easier.',
  //   icon: '/icons/home/ai-nav.png',
  //   href: '/services/ai-development-services',
  // },
  {
    title: 'ERP Solutions',
    description:
      'Transforming ideas into reality with creative, reliable, and customised ERP software solutions designed for your needs.',
    icon: '/icons/home/erp-nav.png',
    href: '/services/erp-solutions',
  },
  {
    title: 'E-Commerce Development',
    description:
      'Helping you grow your online store with user-friendly e-commerce solutions that make selling a breeze.',
    icon: '/icons/home/ecom-nav.png',
    href: '/services/e-commerce-development',
  },
  {
    title: 'Data Center Management',
    description:
      'Unlock peak datacenter performance and drastically cut costs with our 24/7 proactive management and seamless migration services.',
    icon: '/icons/home/datacenter-nav.png',
    href: '/services/datacenter-management',
  },
  {
    title: 'Cloud Services',
    description:
      'Maximize your cloud investment and eliminate complexity with our comprehensive multi-cloud management services.',
    icon: '/icons/home/cloud-nav.png',
    href: '/services/cloud-services',
  },
  {
    title: 'Cloud Migration Solutions',
    description:
      'Seamlessly move to the cloud with our expert migration services, making your transition smooth and simple.',
    icon: '/icons/home/cloudmig-nav.png',
    href: '/services/cloud-migration-services',
  },

  {
    title: 'Mobile App Development',
    description:
      'Developing mobile apps that connect with users and bring your vision to life seamlessly.',
    icon: '/icons/home/mobile-nav.png',
    href: '/services/mobile-app-development',
  },
  {
    title: 'Web Design & Development',
    description:
      'Creating beautiful, functional websites that connect with users and bring your vision to life.',
    icon: '/icons/home/webdesign-nav.png',
    href: '/services/web-design-and-development',
  },
  {
    title: 'Webhosting Support',
    description:
      'Tailored to your specific needs, our outsourced web hosting support provides round-the-clock expertise at a fixed monthly price.',
    icon: '/icons/home/webhost-nav.png',
    href: '/services/webhosting-support',
  },
  {
    title: 'IT Staff Augmentation',
    description:
      'Quickly scale your IT projects with our flexible staff augmentation, gaining access to top-tier developers and DevOps experts.',
    icon: '/icons/home/itstaff-nav.png',
    href: '/services/it-staff-augmentation',
  },
  {
    title: 'Hire An Engineer',
    description:
      'Gain a dedicated support engineer who seamlessly integrates with your team, providing expert, personalized technical and server support.',
    icon: '/icons/home/hiringeng-nav.png',
    href: '/services/hire-an-engineer',
  },
  {
    title: 'Support & Maintenance',
    description:
      'Count on us for reliable support and maintenance, ensuring your tech runs smoothly and efficiently.',
    icon: '/icons/home/support-nav.png',
    href: '/services/support-and-maintenance',
  },
  {
    title: 'Tech Consultancy',
    description:
      'Technology consultancy that understands your unique challenges and helps you find smart, tailored solutions.',
    icon: '/icons/home/techconsul-nav.png',
    href: '/services/tech-consultancy',
  },
];

const INITIAL_DISPLAY_COUNT = 6;
const LOAD_MORE_INCREMENT = 3;

// Memoized service card
const ServiceCard = React.memo(({ service, index }: { service: Service; index: number }) => {
  return (
    <Link
      href={service.href}
      className="group card relative transform overflow-hidden transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="pointer-events-none absolute inset-0" />
      <div className="relative z-10 flex flex-col items-center p-3 md:p-6 text-center lg:py-10">
        <div className="perspective mb-6 h-16 w-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 p-1 lg:h-24 lg:w-24 lg:p-1">
          <div className="h-full w-full origin-center transform transition-transform duration-700 group-hover:rotate-y-180 bg-white p-1 rounded-full">
            <Image
              src={service.icon}
              alt={service.title}
              width={100}
              height={100}
              className="object-contain bg-gradient-to-br from-purple-600 to-blue-600 rounded-full lg:p-4 p-2"
              placeholder="blur"
              blurDataURL={service.icon}
              priority={index < INITIAL_DISPLAY_COUNT}
              loading={index >= INITIAL_DISPLAY_COUNT ? 'lazy' : 'eager'}
              sizes="(max-width: 1024px) 80px, 100px"
            />
          </div>
        </div>
        <h5 className="medium mb-4 text-gray-900">{service.title}</h5>
        <span className=" text-gray-700">{service.description}</span>
      </div>
    </Link>
  );
});

ServiceCard.displayName = 'ServiceCard';

export default function ServicesGrid() {
  const [displayCount, setDisplayCount] = useState(INITIAL_DISPLAY_COUNT);
  const [isLoading, setIsLoading] = useState(false);

  const visibleServices = useMemo(() => services.slice(0, displayCount), [displayCount]);
  const hasMore = useMemo(() => displayCount < services.length, [displayCount]);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 200)); // smooth UX
    setDisplayCount((prev) => Math.min(prev + LOAD_MORE_INCREMENT, services.length));
    setIsLoading(false);
  }, [isLoading, hasMore]);

  return (
    <div>
      <div className="container py-16 lg:pb-[110px]">
        <header className="flex flex-col items-center py-10 text-center lg:mb-20">
          <div className="gradient-circle mb-4">
            <p className="rounded-full bg-white px-4 py-2 text-gray-900">Our Services</p>
          </div>
          <h1 className="medium mb-6 text-gray-900">
            Innovative Technology Solutions to <br /> Drive Your Growth
          </h1>
          <h6 className="mb-4  max-w-4xl text-gray-700">
            We provide innovative technology solutions that streamline operations, enhance
            efficiency, and drive business growth through software, IT infrastructure, and expert
            consulting.
          </h6>
        </header>

        <div className="mb-20 grid grid-cols-2 gap-2 md:grid-cols-2 lg:mb-22 lg:grid-cols-3">
          {visibleServices.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>

        {hasMore && (
          <div className="text-center">
            <Button size="lg" onClick={loadMore} arrow={false}>
              {isLoading ? (
                <div className="flex">
                  <div className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span> Loading...</span>
                </div>
              ) : (
                'More'
              )}
            </Button>
          </div>
        )}
      </div>
      <div className="bg-blue-50">
        <div className="container flex flex-col py-16 lg:pt-[100px] lg:pb-[110px]">
          <h1 className="medium text-gray-900">Supercharge your</h1>
          <h1 className="medium mb-10 inline-flex gap-2 text-gray-900">
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 bg-clip-text text-transparent">
              business
            </div>
            with Unilaw
          </h1>
          <Button href="/contact" size="lg">
            Get Started Today
          </Button>
        </div>
      </div>
    </div>
  );
}
