'use client';

import React, { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Image from 'next/image';
import Button from '@/components/common/Button';
import type { Swiper as SwiperType } from 'swiper';

const services = [
  {
    tabLabel: 'AI',
    title: ['Smarter Systems with', 'AI'],
    subtitle: 'at the Core',
    description:
      'Unlock automation, insights, and personalization with enterprise-grade AI solutions designed to learn, adapt, and elevate decision-making across your entire business.',
    imageWeb: '/images/home/swiper-ai.avif',
    href: '/services/ai-products-and-services',
  },
  {
    tabLabel: 'ERP',
    title: ['Streamlining', 'Operations'],
    subtitle: 'with Intelligent ERP Solutions',
    description:
      'ERP systems unify workflows from finance to supply chain, providing clarity, control, and real-time decisions for all business operations efficiently.',
    imageWeb: '/images/home/swiper-erp.avif',
    href: '/services/erp-solutions',
  },
  {
    tabLabel: 'Data Center Management',
    title: ['Powering', 'Performance'],
    subtitle: 'with Intelligent Infrastructure',
    description:
      'High-availability data centers deliver speed, security, and seamless scalability, engineered to support mission-critical workloads without compromise.',
    imageWeb: '/images/home/swiper-data.avif',
    href: '/services/datacenter-management',
  },
  {
    tabLabel: 'Cloud Services',
    title: ['Cloud', 'Solutions'],
    subtitle: 'That Scale With You',
    description:
      'Flexible, secure cloud platforms tailored to business goals accelerate innovation while reducing complexity and cost for growing enterprises.',
    imageWeb: '/images/home/swiper-cloud.avif',
    href: '/services/cloud-migration-services',
  },
  {
    tabLabel: 'Web & Apps',
    title: ['Crafting', 'Digital'],
    subtitle: 'Experiences That Drive Engagement',
    description:
      'From responsive websites to intuitive mobile apps, every experience is user-first, future-ready, and designed to maximize engagement.',
    imageWeb: '/images/home/swiper-web.avif',
    href: '/services/web-design-and-development',
  },
  {
    tabLabel: 'Staff Augmentation',
    title: ['Extend Your', 'Team'],
    subtitle: 'with On-Demand Tech Talent',
    description:
      'Extend your team with skilled technology professionals for scalable, efficient, and high-quality project outcomes.',
    imageWeb: '/images/home/swiper-staff.avif',
    href: '/services/it-staff-augmentation',
  },
];

const HomeSwiper = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const handleTabClick = (index: number) => {
    setActiveIndex(index);
    swiperRef.current?.slideTo(index);
  };

  return (
    <div className="flex w-full flex-col items-center justify-center bg-white py-10 lg:py-16">
      <section className="container px-4 md:px-6">
        {/* Heading */}
        <h1 className="text-center text-gray-900">The all-in-one tech company</h1>
        <h1 className="mt-1 text-center text-gray-900">you’ve been looking for</h1>

        {/* Tabs */}
        <div className="relative mt-15 border-b border-gray-200">
          <ul className="hide-scrollbar flex justify-center w-full touch-auto gap-4 overflow-x-auto scroll-smooth sm:gap-6 md:gap-8">
            {services.map((service, index) => (
              <li key={service.href} className="flex-shrink-0">
                <button
                  onClick={() => handleTabClick(index)}
                  className={`relative pb-3 whitespace-nowrap transition-all duration-200  ${
                    activeIndex === index
                      ? 'text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-blue-600 after:transition-all after:duration-300'
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  <span> {service.tabLabel}</span>{' '}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Swiper Section */}
      <section className="relative mt-10 w-full md:mt-14">
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{
            clickable: true,
            el: '.custom-swiper-pagination',
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className="relative container w-full"
        >
          {services.map((service) => (
            <SwiperSlide key={service.href}>
              <div className="relative max-h-[600px] min-h-[400px] w-full overflow-hidden rounded-md sm:h-[65vh] md:h-[70vh]">
                {/* Responsive Background Image */}
                <Image
                  src={service.imageWeb}
                  alt={service.title.join(' ')}
                  fill
                  className="object-cover object-center"
                  sizes="100vw"
                  priority
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/5 to-transparent"></div>

                {/* Content Box */}
                <div className="absolute top-1/2 left-0 z-20 w-full -translate-y-1/2 px-6 sm:px-10 md:px-14 lg:px-20">
                  <div className="flex max-w-lg flex-col rounded-md bg-white/90 p-6 shadow-lg backdrop-blur-sm sm:p-8 md:p-10">
                    <h3 className="flex flex-wrap text-gray-900 md:gap-2 lg:gap-2">
                      {service.title[0]}
                      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {service.title[1]}
                      </div>
                    </h3>
                    <h3 className="mb-4 text-gray-900">{service.subtitle}</h3>
                    <span className="mb-6  text-gray-700">{service.description}</span>
                    <div>
                      <Button href={service.href} variant="secondary" size="md">
                        See Solutions
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Pagination */}
        <div className="custom-swiper-pagination absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 gap-2"></div>
      </section>
    </div>
  );
};

export default HomeSwiper;
