'use client';

import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';

const slides = [
  {
    title1: 'Driving Digital',
    title2: 'Transformation',
    desc: 'Our team specializes in creating custom solutions that streamline your business processes and enhance user experience.',
    img: '/images/home/home-2.4.avif',
  },
  {
    title1: 'Pioneering The Future',
    title2: 'with Technology',
    desc: 'From scalable enterprise systems to intuitive mobile applications, we build technology that makes a difference.',
    img: '/images/home/home-1.avif',
  },
  {
    title1: 'Empowering Innovation,',
    title2: 'Securing Success',
    desc: 'We are devoted to providing the best Software Engineering, Web & App Development, Consultancy and Digital Services.',
    img: '/images/home/home-3.avif',
  },
];

export default function HeroSwiper() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const [swiperReady, setSwiperReady] = useState(false);

  useEffect(() => {
    setSwiperReady(true);
  }, []);

  return (
    <div className="relative h-screen max-h-[1000px] w-full overflow-hidden">
      {swiperReady && (
        <Swiper
          modules={[Navigation, Pagination, Autoplay, A11y]}
          slidesPerView={1}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          className="h-full w-full"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div className="relative h-full w-full">
                <Image
                  src={slide.img}
                  alt={slide.title1}
                  fill
                  priority={idx === 0}
                  className="object-cover object-[80%_50%]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
                <div className="relative container mx-auto flex h-full flex-col justify-center px-6 text-white">
                  <h1 className="h1B medium">{slide.title1}</h1>
                  <h1 className="h1B medium mb-6">{slide.title2}</h1>
                  <h6 className="light mb-10 max-w-2xl">{slide.desc}</h6>
                  <a
                    href="/contact"
                    className="w-fit border border-gray-100 px-6 py-3 text-gray-100 transition-colors duration-300 hover:border-transparent hover:bg-white hover:text-black"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {/* Previous Button */}
      <button
        ref={prevRef}
        className="absolute bottom-20 left-3 z-20 flex h-[clamp(2.5rem,4vw,4.5rem)] w-[clamp(2.5rem,3vw,3rem)] -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/10 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-black active:scale-95 sm:left-4 md:top-1/2 md:left-6 lg:top-1/2"
        aria-label="Previous Slide"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 11 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="scale-[clamp(0.8,1vw,1.1)] rotate-180"
        >
          <path
            d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z"
            fill="currentColor"
          />
        </svg>
      </button>

      {/* Next Button */}
      <button
        ref={nextRef}
        className="absolute right-3 bottom-20 z-20 flex h-[clamp(2.5rem,4vw,4.5rem)] w-[clamp(2.5rem,3vw,3rem)] -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/10 text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95 sm:right-4 md:top-1/2 md:right-6 lg:top-1/2"
        aria-label="Next Slide"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 11 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="scale-[clamp(0.8,1vw,1.1)]"
        >
          <path
            d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}
