'use client';

import { memo, useMemo } from 'react';
import Image from 'next/image';
import Button from '@/components/common/Button';

interface Value {
  title: string;
  image: string;
  description: string;
}

const valuesData: Value[] = [
  {
    title: 'Collaboration',
    image: '/images/cards/colcul.avif',
    description:
      'We believe in the power of teamwork and work closely with our clients to achieve their goals.',
  },
  {
    title: 'Excellence',
    image: '/images/cards/Excellence.avif',
    description:
      "We are committed to delivering high-quality solutions that exceed our clients' expectations.",
  },
  {
    title: 'Integrity',
    image: '/images/cards/growth.avif',
    description:
      'We conduct our business with honesty and transparency, building trust with our clients and partners.',
  },
  {
    title: 'Innovation',
    image: '/images/cards/impct.avif',
    description:
      'We embrace change and continuously seek new ways to improve our services and solutions.',
  },
];

// Memoized Card to prevent unnecessary re-renders
const ValueCard = memo(function ValueCard({ title, image, description }: Value) {
  return (
    <article className="group bg-white" aria-labelledby={`value-${title}`}>
      <div className="relative aspect-[4/3] h-[200px] w-full overflow-hidden">
        <div className="absolute z-10 h-full w-full bg-black/10" />
        <Image
          src={image}
          alt={title}
          fill
          priority={title === 'Collaboration'} // critical LCP image
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 300px"
          className="object-cover"
          blurDataURL={'/images/cards/about-value.avif'}
        />
      </div>
      <div className="relative z-20 bg-white p-6 transition-transform duration-300 group-hover:-translate-y-15">
        <h5 id={`value-${title}`} className="mb-4 font-semibold text-gray-900">
          {title}
        </h5>
        <span className="text-gray-700">{description}</span>
      </div>
    </article>
  );
});
ValueCard.displayName = 'ValueCard';

export default function AboutValues() {
  const memoizedValues = useMemo(() => valuesData, []);

  return (
    <section className="flex flex-col gap-10 rounded-xl py-16 lg:pt-[150px] lg:pb-[110px]">
      {/* <div className="container">
        <div className="flex flex-col items-center text-center">
          <h1 className="h1B medium mb-6 text-gray-900">Meet Our Team</h1>
          <h6 className="mb-10 max-w-2xl text-gray-700 lg:mb-20">
            These exceptional team members drive our work, shaping every project, decisions, and
            outcomes for clients and communities.
          </h6>
        </div>
      </div>
      <div className="h-[500px]">
        <AbstractImageLooper />
      </div> */}

      {/* Values Section */}
      <section className="bg-gray-50 py-16 lg:pt-[150px] lg:pb-[110px]">
        <div className="container">
          <div className="flex flex-col items-center text-center">
            <h1 className="h1B medium mb-6 text-gray-900">Our Values</h1>
            <h6 className="mb-10 max-w-2xl text-gray-700 lg:mb-20">
              These core principles guide everything we do, shaping our strategy, decisions, and
              impact on clients and communities.
            </h6>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {memoizedValues.map((value) => (
              <ValueCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container flex flex-col items-center justify-center py-16 text-center lg:!px-40 lg:pt-[100px] lg:pb-[110px]">
        <h1 className="medium inline-flex gap-2 text-gray-900">
          Ready to
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 bg-clip-text text-transparent">
            Transform
          </div>
          <br />
        </h1>
        <h1 className="medium mb-6 text-gray-900">Your Business?</h1>
        <h6 className="mb-10 text-gray-700 lg:mb-20 max-w-3xl">
          Contact us today to learn how we can help you navigate the complexities of technology
          and achieve your goals with confidence.
        </h6>

        <div className="mb-10 flex w-full flex-row justify-between gap-5 lg:mb-20">
          <div className="flex-1">
            <h1 className="medium mb-4 text-gray-900">40 M+</h1>
            <span className="text-gray-700">User Interactions Made</span>
          </div>
          <div className="flex-1">
            <h1 className="medium mb-4 text-gray-900">50+</h1>
            <span className="text-gray-700">AI Solutions</span>
          </div>
          <div className="flex-1">
            <h1 className="medium mb-4 text-gray-900">100%</h1>
            <span className="text-gray-700"> Customer Satisfaction Rate</span>
          </div>
        </div>

        <Button href="/contact" size="lg" arrow={false}>
          Get in Touch
        </Button>
      </section>
    </section>
  );
}
