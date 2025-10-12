'use client';

import Image from 'next/image';
import { memo, FC, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroContent {
  image: string;
  alt: string;
  badge: string;
  title: string;
  subtitle: string;
}

interface DynamicHeroProps {
  pathname?: string; // optional, allows parent override
}

// Central hero content map
const heroMap: Record<string, HeroContent> = {
  
  '/blog': {
    image: '/images/banner/bannera11.avif',
    alt: 'blog',
    badge: 'Our Blog',
    title: 'Explore Insights and Stories That Inspire',
    subtitle:
      'Dive into our latest articles, thought leadership pieces, and expert analyses, providing you with knowledge, inspiration, and practical guidance.',
  },
  '/career': {
    image: '/images/banner/bannera12.avif',
    alt: 'career',
    badge: 'Our Career',
    title: 'Join Us and Shape the Future Together',
    subtitle:
      'Our guiding principles drive every decision we make, influencing our strategy, our collaborations, and the lasting impact we create for clients and communities.',
  },
};

// Default hero content fallback
const defaultContent: HeroContent = {
  image: '/images/banner/default.avif',
  alt: 'Hero image',
  badge: 'Welcome',
  title: 'Welcome',
  subtitle: 'Explore our platform and solutions.',
};

const DynamicHero: FC<DynamicHeroProps> = ({ pathname: propPathname }) => {
  const currentPathname = usePathname();
  const pathname = propPathname ?? currentPathname;
  const content = heroMap[pathname ?? ''] || defaultContent;

  // GSAP image zoom animation
  const imageRef = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;

    // Prevent duplicate ScrollTrigger registrations
    if (el.dataset.gsapped) return;
    el.dataset.gsapped = 'true';

    gsap.fromTo(
      el,
      { scale: 1.2, y: 50, opacity: 70 },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      },
    );
  }, []);

  // GSAP text animation (staggered)
  const textRef = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;

    if (el.dataset.gsapped) return;
    el.dataset.gsapped = 'true';

    gsap.fromTo(
      el.children,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      },
    );
  }, []);

  return (
    <section className="relative h-[500px] w-full overflow-hidden">
      {/* Hero Background */}
      <div ref={imageRef} className="relative z-0 h-full w-full">
        <Image
          src={content.image}
          alt={content.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
          className="h-full w-full object-cover"
          style={{ objectPosition: 'center' }}
        />
      </div>

      {/* Overlay for CLS stability */}
      <div className="absolute inset-0 z-1 h-full w-full bg-black/20" aria-hidden="true" />

      {/* Hero Text */}
      <div
        ref={textRef}
        className="absolute inset-0 z-2 flex h-full w-full flex-col items-center justify-center text-center"
      >
        <header className="flex flex-col items-center pt-16">
          <div className="gradient-circle mb-4">
            <span className="rounded-full bg-white px-4 py-2 text-gray-900">{content.badge}</span>
          </div>
          <h1 className="h1B medium mb-6 max-w-2xl text-gray-100 lg:max-w-3xl">{content.title}</h1>
          <h6 className="light mb-4 max-w-2xl text-gray-100 lg:max-w-4xl">{content.subtitle}</h6>
        </header>
      </div>
    </section>
  );
};

export default memo(DynamicHero);
