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
  const [currentChallenge, setCurrentChallenge] = useState(0)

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
          className="relative container flex w-full justify-center overflow-hidden bg-white py-10"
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
        <>
          <section className="py-16 lg:pt-[100px] lg:pb-[110px]">
            <div className="container">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
                {/* Left title */}
                <h2 className="leading-tight font-semibold text-gray-900">
                  {challenges?.title?.split(' ').map((word, index, arr) => {
                    const isSecond = index === 1;
                    const isLast = index === arr.length - 1;
                    return (
                      <h2
                        key={index}
                        className={`mr-2 inline-block ${isSecond || isLast ? 'text-gray-400' : ''}`}
                      >
                        {word}{' '}
                      </h2>
                    );
                  })}
                </h2>
                {/* Right description */}
                <div className="lg:text-md max-w-xl text-base leading-relaxed text-gray-600">
                  {challenges?.description}
                </div>
              </div>
            </div>
          </section>
         <section className="bg-[#f6fbfb] py-16 lg:pt-[100px] lg:pb-[110px]">
<div className="container mx-auto flex flex-col gap-8 px-4 lg:flex-row lg:gap-12 lg:px-0">

  {/* LEFT TABS */}
<div className="w-full lg:w-1/3">
  <div className="flex flex-col gap-3">
    {challenges?.items?.map((item, index) => {
      const isActive = currentChallenge === index

      return (
        <button
          key={index}
          onClick={() => setCurrentChallenge(index)}
          className={`
            w-full text-left rounded-xl border px-5 py-4
            transition-all duration-300
            ${
              isActive
                ? 'border-black bg-white shadow-md'
                : 'border-gray-200 bg-gray-50 hover:bg-white'
            }
          `}
        >
          <div className="flex items-start gap-3">
            <span
              className={`
                mt-1 h-2 w-2 rounded-full
                ${isActive ? 'bg-[#f59e0b]' : 'bg-gray-300'}
              `}
            />
            <h6 className="text-sm sm:text-[15px] font-medium text-[#0f172a]">
              {item?.title}
            </h6>
          </div>
        </button>
      )
    })}
  </div>
</div>


  {/* RIGHT CONTENT */}
  <div className="flex-1">
    <div
      className="
        relative overflow-hidden rounded-2xl
        bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)] py-16 text-white bg-blend-overlay
        border border-white/10
        px-6 py-8
        sm:px-8 sm:py-10
        lg:px-10 lg:py-12
        text-white
        backdrop-blur-sm
      "
    >
      {/* Badge */}
      <span className="inline-block rounded-full border border-[#f59e0b]/60 bg-[#f59e0b]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#f59e0b]">
        Our Solution
      </span>

      {/* Title */}
      <h3 className="mt-5 max-w-2xl text-xl sm:text-2xl lg:text-3xl font-semibold leading-snug">
        {challenges?.items[currentChallenge]?.solutionTitle}
      </h3>

      {/* Description */}
      <p className="mt-4 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-gray-300">
        {challenges?.items[currentChallenge]?.solutionDescription}
      </p>

      {/* CTA */}
      <button
        className="
          mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-2
          rounded-full bg-white px-6 py-3
          text-sm font-medium text-black
          transition hover:bg-gray-100
        "
      >
        <span>📞</span>
        Connect with us
      </button>

      {/* STATS */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 text-sm text-gray-200">
        {[
          '2M+ records processed with accuracy',
          '40% reduction in clinical admin time',
          '99.8% uptime across healthcare systems',
        ].map((stat, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f59e0b] text-black text-xs">
              ✓
            </span>
            <span className="leading-snug">{stat}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>

</section>

        </>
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
