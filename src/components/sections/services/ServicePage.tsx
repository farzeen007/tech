'use client';

import React, { memo, useMemo, useState, useCallback, Suspense, useRef, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { servicedata } from '@/data/ServiceData';
import Button from '@/components/common/Button';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { RobotSVG } from '@/app/not-found';
import GlareHover from '@/components/common/GlareHover';
import ReactPlayer from 'react-player';

gsap.registerPlugin(ScrollTrigger);

type Service = {
  id: string | number;
  hero?: {
    image?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    descriptionsub?: string;
    heroimg?: string;
  };
  videoInfo?: { src?: string };
  servicesoffering?: {
    title?: string;
    description?: string;
    items?: Array<{ icon: string; title?: string; description?: string }>;
    tabs?: Array<{
      tabName: string;
      items: Array<{ icon: string; title?: string; description?: string }>;
    }>;
  };
  technologies?: {
    title?: string;
    description?: string;
    items?: Array<{ icon: string; title?: string; description?: string }>;
    categories?: Array<{
      name: string;
      items: Array<{ icon: string; title?: string; description?: string }>;
    }>;
  };
  features?: {
    title?: string;
    description?: string;
    items?: Array<{ icon: string; title?: string; description?: string }>;
  };
  whyChooseUs?: { title?: string; description?: string };
  cta?: { link: string; text: string };
};

interface FeatureItem {
  title?: string;
  description?: string;
  icon: string;
}

const Card = memo<{ feature: FeatureItem }>(({ feature }) => {
  return (
    <article className="group flex h-full min-h-[300px] flex-col transition-shadow duration-300">
      <div className="relative min-h-[230px] w-full overflow-hidden">
        <Image
          src={feature.icon}
          alt={feature.title ?? 'feature-image'}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={80}
          loading="lazy"
          placeholder="blur"
          blurDataURL={feature.icon}
        />
      </div>
      <div className="h-full min-h-[200px] bg-gray-50 p-6 lg:min-h-[300px] lg:p-8">
        <h5 className="mb-4 text-gray-900">{feature.title}</h5>
        <span className="text-gray-700">{feature.description}</span>
      </div>
    </article>
  );
});
Card.displayName = 'Card';

const ServiceOfferingItem = memo<{
  feature: { icon: string; title?: string; description?: string };
  index: number;
}>(({ feature, index }) => (
  <GlareHover
    glareColor="#ffffff"
    glareOpacity={0.3}
    glareAngle={-40}
    glareSize={400}
    transitionDuration={900}
    playOnce={true}
    className="group h-full transition-transform duration-300 hover:-translate-y-2"
  >
    <article className="flex h-full flex-col gap-4 rounded-md border border-gray-500 p-6 lg:p-10">
      <div className="relative mb-2 h-16 w-16 overflow-hidden rounded-full border border-gray-500 p-5 transition-transform duration-500 ease-in-out group-hover:rotate-y-180 lg:h-20 lg:w-20">
        <Image
          src={feature.icon}
          alt={feature.title ?? `service-offering-${index}`}
          fill
          className="object-contain p-5"
          sizes="64px"
          quality={80}
          loading="lazy"
          placeholder="blur"
          blurDataURL={feature.icon}
        />
      </div>
      <h5 className="text-gray-100">{feature.title}</h5>
      <span className="text-gray-300">{feature.description}</span>
    </article>
  </GlareHover>
));
ServiceOfferingItem.displayName = 'ServiceOfferingItem';

const TechnologyItem = memo<{
  tech: { icon: string; title?: string; description?: string };
  index: number;
}>(({ tech }) => (
  <article className="glass-card ransition-transform flex min-h-[300px] flex-col gap-4 p-6 duration-300 hover:-translate-y-2 lg:min-h-[400px]">
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-3 lg:h-16 lg:w-16">
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
        <Image
          src={tech.icon}
          alt={tech.title ?? 'tech'}
          fill
          className="object-contain"
          sizes="100px"
          quality={80}
          loading="lazy"
          placeholder="blur"
          blurDataURL={tech.icon}
        />
      </div>
    </div>
    <h5 className="text-gray-100">{tech.title}</h5>
    <span className="text-gray-300">{tech.description}</span>
  </article>
));
TechnologyItem.displayName = 'TechnologyItem';

const TabButton = memo<{ isActive: boolean; onClick: () => void; label: string }>(
  ({ isActive, onClick, label }) => (
    <button
      type="button"
      className={`flex-shrink-0 px-4 py-3 font-medium whitespace-nowrap transition-colors duration-200 ${
        isActive
          ? 'border-b-2 border-blue-600 text-white'
          : 'border-b-2 border-transparent text-gray-500 hover:text-gray-200'
      }`}
      onClick={onClick}
      aria-pressed={isActive}
    >
      {label}
    </button>
  ),
);
TabButton.displayName = 'TabButton';

const TechTabButton = memo<{ isActive: boolean; onClick: () => void; label: string }>(
  ({ isActive, onClick, label }) => (
    <button
      type="button"
      className={`flex-shrink-0 px-4 py-2 font-medium whitespace-nowrap transition-colors duration-200 ${
        isActive
          ? 'border-b-2 border-blue-600 text-gray-100'
          : 'border-b-2 border-transparent text-gray-500 hover:text-gray-300'
      }`}
      onClick={onClick}
      aria-pressed={isActive}
    >
      {label}
    </button>
  ),
);
TechTabButton.displayName = 'TechTabButton';

// ============================================================================
// MAIN SERVICE PAGE
// ============================================================================
const ServicePage: React.FC = () => {
  const pathname = usePathname() || '';
  const scope = useRef<HTMLDivElement>(null); // Parent container for scope
  const videoRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      if (!videoRef.current) return;

      // 1. Setup the ScrollTrigger Animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: videoRef.current,
          start: 'top 90%', // Starts when video top is 90% down the screen
          end: 'top 20%', // Finishes when video top is 20% down
          scrub: 1.5, // Smooth delay for 'premium' feel
          toggleActions: 'play reverse play reverse',
        },
      });

      tl.fromTo(
        videoRef.current,
        {
          opacity: 0,
          scale: 0.8,
          y: 100,
          clipPath: 'inset(10% 10% 10% 10% round 40px)',
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          ease: 'power2.out',
        },
      );

      // 2. Intersection Observer for Play/Pause logic
      // We use a separate observer so it doesn't conflict with ScrollTrigger
      const observer = new IntersectionObserver(
        ([entry]) => {
          setPlaying(entry.isIntersecting);
        },
        { threshold: 0.6 }, // Only play when 60% visible
      );

      observer.observe(videoRef.current);

      // Cleanup is handled automatically by useGSAP
      return () => {
        observer.disconnect();
      };
    },
    { scope: scope },
  );

  const slug = useMemo(() => pathname.split('/').filter(Boolean).pop() || '', [pathname]);
  const service: Service | undefined = useMemo(
    () => servicedata.find((s) => String(s.id) === String(slug)),
    [slug],
  );

  const [servicesTab, setServicesTab] = useState(0);
  const [techTab, setTechTab] = useState(0);

  const handleServicesTabChange = useCallback((index: number) => setServicesTab(index), []);
  const handleTechTabChange = useCallback((index: number) => setTechTab(index), []);

  const imageRef = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;

    // Prevent duplicate ScrollTrigger registrations
    if (el.dataset.gsapped) return;
    el.dataset.gsapped = 'true';

    gsap.fromTo(
      el,
      { scale: 1.2, y: 50, opacity: 0.7 },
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

  const {
    hero = {},
    servicesoffering = {},
    videoInfo = {},
    challenges = {},
    technologies = {},
    features = {},
    whyChooseUs = {},
    cta,
  } = service ?? {};

  const isErp = useMemo(() => slug === 'erp-solutions', [slug]);

  const hasServiceTabs = useMemo(
    () => isErp && (servicesoffering.tabs?.length ?? 0) > 0,
    [isErp, servicesoffering.tabs],
  );

  const hasServiceItems = useMemo(
    () => (servicesoffering.items?.length ?? 0) > 0,
    [servicesoffering.items],
  );
  const hasVideoInfo = useMemo(() => Boolean(videoInfo?.src), [videoInfo?.src]);

  const hasChallenges = useMemo(() => (challenges.items?.length ?? 0) > 0, [challenges.items]);
  const hasTechCategories = useMemo(
    () => (technologies.categories?.length ?? 0) > 0,
    [technologies.categories],
  );

  const hasFeatures = useMemo(() => (features.items?.length ?? 0) > 0, [features.items]);

  if (!service) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)] py-16 text-white">
        <div className="mb-10 w-full max-w-[120px]">
          <RobotSVG />
        </div>
        <div className="mx-auto flex max-w-2xl flex-col text-center">
          <h1 className="mb-4">Service Not Found</h1>

          <span className="mb-10">
            Sorry, we couldn’t locate the service you’re looking for. Please check the URL or
            navigate back to our services menu to explore what we offer.
          </span>

          <Link href="/services">
            <Button arrow={false}>Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero */}
      <header className="relative top-0 flex h-[400px] w-full justify-center overflow-hidden">
        <div ref={imageRef} className="relative h-full w-full">
          <Image
            src={hero.image ?? '/images/banner/bannera3.avif'}
            alt={hero.title ?? 'Service hero'}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
            quality={80}
            blurDataURL={hero.image}
          />
        </div>
        <div className="absolute inset-0 h-full w-full bg-black/10" />
        {hero.title && (
          <div className="absolute bottom-0 container">
            <h1 className="h1A mb-10 text-gray-100">{hero.title}</h1>
          </div>
        )}
      </header>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center">
        <div className="container flex w-full flex-row items-center py-4 lg:pt-6">
          <p className="text-gray-500">
            <Link href="/" className="transition-colors hover:underline">
              <span>Home</span>
            </Link>
            <span> {' / '} </span>
            <span aria-current="page">{hero.title}</span>
          </p>
        </div>
      </nav>

      {/* Intro */}
      <section className="flex items-center">
        <div
          className={`container flex flex-col items-center justify-between gap-10 bg-white ${hasVideoInfo ? 'pt-10 pb-0' : 'py-10 lg:pb-[100px]'} lg:flex-row lg:gap-16`}
        >
          <div className="flex flex-col items-start justify-start text-left lg:w-4/5">
            {hero.subtitle && <h3 className="mb-4 text-gray-900">{hero.subtitle}</h3>}
            {hero.description && <span className="mb-4 text-gray-700">{hero.description}</span>}
            {hero.descriptionsub && (
              <span className="mb-10 text-gray-700">{hero.descriptionsub}</span>
            )}
            <Button href="/contact" size="lg">
              Lets Talk
            </Button>
          </div>
        </div>
      </section>

      {/* videoInfo */}
      {hasVideoInfo && (
        <section
          ref={scope}
          className="relative container flex w-full justify-center overflow-hidden bg-white py-16 lg:pt-[100px] lg:pb-[110px]"
        >
          <div
            ref={videoRef}
            className="relative aspect-video w-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            onClick={() => setPlaying(!playing)}
          >
            <ReactPlayer
              src={videoInfo?.src}
              playing={playing}
              muted
              loop
              width="100%"
              height="100%"
              playsInline
              style={{ position: 'absolute', top: 0, left: 0 }}
            />

            {/* Improved Overlay Logic */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${!playing ? 'bg-black/40' : 'group bg-transparent hover:bg-black/20'}`}
            >
              <div
                className={`transform transition-all duration-300 ${playing ? 'scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100' : 'scale-100 opacity-100'}`}
              >
                <Image
                  src={playing ? '/icons/pause.png' : '/icons/play.png'}
                  alt="control"
                  width={80}
                  height={80}
                  className="drop-shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/*challenges*/}

      {hasChallenges && (
        <div className="bg-gray-50">
          {/* HEADER */}
          <section className="container flex flex-col gap-6 pt-16 pb-0 lg:pt-[100px]">
            <div>
              <div className="flex flex-wrap leading-tight font-semibold">
                {challenges?.title?.split(' ').map((word, index) => (
                  <h1
                    key={index}
                    className={`mr-2 ${
                      index === 1 || index === 2 ? 'text-gray-400' : 'text-gray-900'
                    }`}
                  >
                    {word}
                  </h1>
                ))}
              </div>
            </div>

            <h6 className="leading-relaxed text-gray-700">{challenges?.description}</h6>
          </section>

          {/* TABS + CONTENT */}
          <section className="py-16 lg:pt-[50px] lg:pb-[110px]">
            <div className="container mx-auto">
              {/* Tabs */}
              <div className="relative">
                <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-8 sm:gap-4 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
                  {challenges?.items?.map((item, index) => {
                    const isActive = index === activeIndex;

                    return (
                      <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`group relative flex-shrink-0 rounded-xl px-5 py-3 text-sm transition-all duration-300 lg:w-full ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-lg ring-2 ring-blue-600'
                            : 'bg-gray-200 text-gray-600 hover:bg-gray-300 hover:shadow-md'
                        }`}
                      >
                        <span className="relative z-10 block text-center">{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div
                className={`relative mt-6 rounded-[28px] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_30px_80px_rgba(37,99,235,0.18)] ring-2 ring-blue-600 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.12),0_40px_120px_rgba(37,99,235,0.25)] lg:p-12`}
              >
                {/* Ambient glow */}
                <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-gradient-to-br from-blue-500/10 via-transparent to-transparent" />

                {/* Inner border for depth */}
                <div className="pointer-events-none absolute inset-px rounded-[26px] ring-1 ring-gray-200" />

                {/* CONTENT */}
                <div className="relative z-10 flex flex-col gap-10 lg:gap-8">
                  {/* Description */}
                  <p className="text-lg text-gray-700 md:text-xl lg:text-lg">
                    {challenges.items[activeIndex]?.description}
                  </p>

                  {/* SOLUTION HIGHLIGHT */}
                  <div className="relative mt-4 rounded-3xl bg-white/90 p-6 shadow-[0_14px_45px_rgba(37,99,235,0.18)] ring-1 ring-gray-200/80 backdrop-blur transition-all duration-500 hover:-translate-y-[2px] sm:p-8 lg:p-10">
                    {/* Soft focus glow */}
                    <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/8 via-transparent to-transparent" />

                    <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
                      {/* LEFT — Solution Narrative */}
                      <div className="flex flex-col gap-6 lg:col-span-7">
                        <h4 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                          {challenges.items[activeIndex]?.solutionTitle}
                        </h4>

                        <p className="max-w-xl leading-relaxed text-gray-700">
                          {challenges.items[activeIndex]?.solutionDescription}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-4">
                          <Button href="/contact" size="lg">
                            Connect with us
                          </Button>
                          <Button
                            href="/about"
                            size="lg"
                            variant="outline"
                            className="hover:border-blue-600 hover:text-blue-700"
                          >
                            Learn More
                          </Button>
                        </div>
                      </div>

                      {/* RIGHT — Impact Stats */}
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-8">
                        {[
                          { label: 'Reduction in documentation time', value: '35–50%' },
                          { label: 'Increase in daily patient throughput', value: '15–30%' },
                          { label: 'Drop in claim denials & readmissions' },
                        ].map((stat, idx) => (
                          <div
                            key={idx}
                            className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/50 px-5 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.08)] backdrop-blur-[14px] backdrop-saturate-150 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_55px_rgba(37,99,235,0.18)]"
                          >
                            {/* Glass reflection */}
                            <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/70 via-white/30 to-transparent opacity-60" />
                            <div className="pointer-events-none absolute inset-px rounded-3xl ring-1 ring-white/50" />

                            <div className="relative flex items-center gap-4">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 font-bold text-blue-700 shadow">
                                ✓
                              </div>

                              <div>
                                {stat.value && (
                                  <p className="text-3xl font-extrabold text-gray-900">
                                    {stat.value}
                                  </p>
                                )}
                                <p className="mt-1 text-sm text-gray-700">{stat.label}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Services Offering */}
      {(hasServiceTabs || hasServiceItems) && (
        <section className="bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)] py-16 text-white bg-blend-overlay lg:pt-[100px] lg:pb-[110px]">
          <div className="container">
            {servicesoffering.title && (
              <h1 className="mb-4 text-gray-100">{servicesoffering.title}</h1>
            )}
            {servicesoffering.description && (
              <h6 className="mb-10 max-w-xl text-gray-300 lg:mb-20 lg:max-w-3xl">
                {servicesoffering.description}
              </h6>
            )}

            {hasServiceTabs ? (
              <>
                <div className="hide-scrollbar mb-10 flex w-full touch-auto gap-4 overflow-x-auto scroll-smooth border-b border-b-gray-500 lg:mb-15">
                  {servicesoffering.tabs!.map((tab, idx) => (
                    <TabButton
                      key={`service-tab-${idx}`}
                      isActive={servicesTab === idx}
                      onClick={() => handleServicesTabChange(idx)}
                      label={tab.tabName}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {servicesoffering.tabs![servicesTab].items.map((feature, idx) => (
                    <ServiceOfferingItem
                      key={`service-item-${servicesTab}-${idx}`}
                      feature={feature}
                      index={idx}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="grid h-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {servicesoffering.items?.map((feature, idx) => (
                  <ServiceOfferingItem key={`service-item-${idx}`} feature={feature} index={idx} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Features Section (Optimized with Swiper) */}
      {hasFeatures && (
        <section className="bg-white py-16 lg:pt-[100px] lg:pb-[110px]">
          <div className="container">
            {features.title && <h1 className="mb-4 text-gray-900"> {features.title}</h1>}
            {features.description && (
              <h6 className="mb-10 max-w-xl text-gray-700 lg:mb-20 lg:max-w-3xl">
                {features.description}
              </h6>
            )}

            <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-gray-100" />}>
              <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={24}
                slidesPerView={1}
                autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                pagination={{ clickable: true }}
                breakpoints={{
                  768: { slidesPerView: 2, spaceBetween: 24 },
                  1024: { slidesPerView: 3, spaceBetween: 32 },
                }}
                className="mySwiper"
              >
                {features.items!.map((feature, idx) => (
                  <SwiperSlide key={`feature-${idx}`} className="min-h-[300px]">
                    <Card feature={feature} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Suspense>
          </div>
        </section>
      )}

      {/* Technologies */}
      {hasTechCategories && (
        <section className="bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)] py-16 text-white bg-blend-overlay lg:pt-[100px] lg:pb-[110px]">
          <div className="container">
            {technologies.title && (
              // <h1 className="light mb-4 text-gray-100">{technologies.title}</h1>
              <h1 className="mb-4 text-gray-100">Future-Ready Tech Stack</h1>
            )}
            {technologies.description && (
              <h6 className="mb-10 max-w-xl text-gray-300 lg:mb-20 lg:max-w-3xl">
                {technologies.description}
              </h6>
            )}

            <div className="hide-scrollbar mb-10 flex w-full touch-auto gap-4 overflow-x-auto scroll-smooth border-b border-b-gray-500 lg:mb-15">
              {technologies.categories!.map((cat, idx) => (
                <TechTabButton
                  key={`tech-tab-${idx}`}
                  isActive={techTab === idx}
                  onClick={() => handleTechTabChange(idx)}
                  label={cat.name}
                />
              ))}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {technologies.categories![techTab].items.map((tech, idx) => (
                <TechnologyItem key={`tech-item-${techTab}-${idx}`} tech={tech} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      {whyChooseUs?.title && (
        <section className="container flex flex-col items-center justify-center py-16 text-center lg:pt-[100px] lg:pb-[110px]">
          <h2 className="medium mb-8 max-w-xl text-gray-900 lg:max-w-3xl">{whyChooseUs.title}</h2>
          {whyChooseUs.description && (
            <h6 className="light mb-12 max-w-xl text-gray-700 lg:max-w-4xl">
              {whyChooseUs.description}
            </h6>
          )}
          {cta?.link && cta?.text && (
            <Button href={cta.link} size="lg" arrow={false}>
              {cta.text}
            </Button>
          )}
        </section>
      )}
    </div>
  );
};

export default memo(ServicePage);
