'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  number: string;
  label: string;
  label2: string;
}

const stats: Stat[] = [
  { number: '15 +', label: 'Years of ', label2: 'Industry Experience' },
  { number: '5 x', label: 'Faster ', label2: ' Deployment' },
];

export default function AboutHero() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const imgWrapRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  const missionImgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!heroRef.current || !imgWrapRef.current || !nextRef.current) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top 5%',
          end: '+=100%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      heroTl.fromTo(
        imgWrapRef.current,
        { scale: 0.8, borderRadius: '0.75rem' },
        { scale: 1, borderRadius: '0rem', ease: 'power2.out', duration: 1 },
      );

      heroTl.addLabel('overlayStart', 0);
      heroTl.addLabel('textStart', 0.2);

      heroTl.to(
        overlayRef.current,
        { opacity: 1, ease: 'power2.inOut', duration: 1 },
        'overlayStart',
      );

      heroTl.fromTo(
        headingRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out', duration: 1.5 },
        'textStart',
      );

      heroTl.fromTo(
        subtitleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power3.out', duration: 1.3 },
        'textStart+=0.5',
      );

      heroTl.to({}, { duration: 3 });

      gsap.fromTo(
        nextRef.current,
        { y: '120%' },
        {
          y: '0%',
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'bottom bottom+=50',
            end: '+=100%',
            scrub: 1,
          },
        },
      );
      heroTl.fromTo(
        missionImgRef.current,
        { scale: 1.2, y: 50, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'power3.out',
          duration: 2.2,
          scrollTrigger: {
            trigger: missionImgRef.current,
            start: 'top 100%',
            toggleActions: 'play none none none',
          },
        },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-full">
      {/* Intro Section */}
      <section className="relative h-[400px] w-full overflow-hidden lg:h-[500px]">
        <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center px-4 text-center">
          <header className="flex flex-col items-center pt-16">
            <div className="gradient-circle mb-4">
              <span className="text-vlue-950 rounded-full bg-white px-4 py-2">About</span>
            </div>
            <h1 className="h1B medium mb-6 max-w-2xl text-gray-900 lg:max-w-3xl">
              Innovating with Purpose, Excelling with Impact
            </h1>
            <h6 className="light mb-4 max-w-xl text-gray-600 lg:max-w-4xl">
              We are dedicated to transforming ideas into impactful digital solutions that empower
              businesses, elevate user experiences, and redefine industry standards.
            </h6>
          </header>
        </div>
      </section>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden">
        <div
          ref={imgWrapRef}
          className="absolute top-0 left-0 h-screen w-full transform-gpu overflow-hidden rounded-md will-change-transform"
        >
          <Image
            src="/images/hero/about-hero-1.avif"
            alt="Data center overview"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1200px"
            className="object-cover"
            quality={80}
          />
          <div
            ref={overlayRef}
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent opacity-0"
          />
          <div className="absolute inset-0 mt-45 flex flex-col items-center justify-start px-4 text-center text-white">
            <h1 ref={headingRef} className="h1A">
              Powering <br /> the Future of Technology
            </h1>
            <span ref={subtitleRef} className="light mt-4 max-w-xl">
              Secure, Scalable, and Smart Solutions for Modern Enterprises
            </span>
          </div>
        </div>

        {/* Next Section */}
        <div
          ref={nextRef}
          className="relative z-10 flex h-screen w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)]  bg-blend-overlay"
        >
          <div className="container mx-auto h-full px-4 py-12 lg:py-24">
            <div className="flex flex-col gap-10 h-full lg:flex-row lg:gap-16 justify-between">
              {/* Left Column */}
              <div className="flex flex-1 flex-col justify-center">
                <h1 className="medium mb-6 text-gray-50 md:max-w-[600px]">
                  Advancing technology through innovation.
                </h1>

                <span className="light mb-4 max-w-full text-sm text-gray-300 sm:text-base md:max-w-[600px]">
                  We prioritize collaboration, transparency, and innovation to build trust and
                  deliver future-ready, data-driven solutions. By merging technical expertise with
                  strategic insight, we create scalable, efficient outcomes that consistently exceed
                  client expectations.
                </span>

                <span className="light mb-6 max-w-full text-sm text-gray-300 sm:text-base md:max-w-[600px] lg:mb-12">
                  Our multidisciplinary team thrives on creativity, precision, and continuous
                  learning, leveraging emerging trends and technologies to craft innovative,
                  high-impact solutions that empower organizations to grow, optimize, and succeed in
                  dynamic, rapidly evolving industries.
                </span>

                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-5 sm:gap-10">
                  {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col items-start">
                      <h3 className="mb-2  text-gray-100 ">{stat.number}</h3>
                      <span className=" text-gray-300 ">{stat.label}</span>
                      {stat.label2 && (
                        <span className=" text-gray-300">{stat.label2}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-1 flex-col md:flex-row lg:flex-col items-center justify-center gap-10">
                {/* Mission Image */}
                <div className="relative h-20 w-full overflow-hidden rounded-md md:h-30 lg:h-full">
                  <div ref={missionImgRef} className="relative h-full w-full">
                    <Image
                      src="/images/hero/missionvission.avif"
                      alt="Mission"
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    />
                  </div>
                </div>

                {/* Mission & Vision */}
                <div className="flex flex-row gap-6 sm:flex-row sm:justify-between">
                  <div className="flex flex-1 flex-col gap-2">
                    <h5 className="medium text-gray-100">Mission</h5>
                    <span className="light text-gray-300">
                      Empowering businesses through technology and innovation.
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    <h5 className="medium text-gray-100">Vision</h5>
                    <span className="light text-gray-300">
                      To be a global leader in delivering innovative software solutions.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
