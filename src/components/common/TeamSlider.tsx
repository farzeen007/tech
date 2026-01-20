'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';

interface ImageItem {
  id: number;
  url: string;
  width: number;
  height: number;
}

const ANIMATION_CONFIG = {
  BASE_SPEED: 30, // px/sec
  GAP: 24,
  SCALE_HOVER: 1.05,
  ROTATE_HOVER: 5,
} as const;

const ImageCard: React.FC<{ img: ImageItem; isHovered: boolean }> = ({ img, isHovered }) => {
  return (
    <div
      className="relative flex-shrink-0 rounded-xl border border-white/20 shadow-2xl transition-transform duration-300 ease-out"
      style={{
        width: img.width,
        height: img.height,
        transform: isHovered
          ? `scale(${ANIMATION_CONFIG.SCALE_HOVER}) rotateY(${ANIMATION_CONFIG.ROTATE_HOVER}deg)`
          : 'scale(1) rotateY(0deg)',
      }}
    >
      <Image
        src={img.url}
        alt={`Gallery ${img.id}`}
        fill
        className="object-cover rounded-xl"
        loading="lazy"
        draggable={false}
        unoptimized
      />

      <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none" />
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(255,255,255,0.2) 10px,
            rgba(255,255,255,0.2) 11px
          )`,
        }}
      />
      <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-white/0 via-white/10 to-white/20 opacity-0 transition-opacity duration-300 hover:opacity-30 pointer-events-none" />
    </div>
  );
};

const AbstractImageLooper: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const lastTimeRef = useRef(Date.now());
  const rafRef = useRef<number | null>(null);

  const images = useMemo<ImageItem[]>(() => {
    const urls = [
      '/images/cards/team4.jpeg',
      '/images/cards/team5.jpeg',
      '/images/cards/team9.jpeg',
      '/images/cards/team2.jpeg',
      '/images/cards/team8.jpeg',
      '/images/cards/team3.jpeg',
      '/images/cards/team6.jpeg',
      '/images/cards/team1.jpeg',
    ];

    return urls.map((url, idx) => {
      const width = Math.floor(Math.random() * 120) + 300;
      const height = Math.floor(Math.random() * 200) + 250;
      return { id: idx + 1, url: `${url}?w=${width}&h=${height}`, width, height };
    });
  }, []);

  const totalWidth = useMemo(() => {
    return images.reduce((sum, img) => sum + img.width + ANIMATION_CONFIG.GAP, 0) * 3;
  }, [images]);

  const animate = useCallback(() => {
    if (!trackRef.current) return;

    const now = Date.now();
    const delta = Math.min((now - lastTimeRef.current) / 1000, 0.1);
    lastTimeRef.current = now;

    if (!isHovered) offsetRef.current += ANIMATION_CONFIG.BASE_SPEED * delta;

    const rowOffset = offsetRef.current % totalWidth;
    trackRef.current.style.transform = `translate3d(-${rowOffset}px, 0, 0)`;

    rafRef.current = requestAnimationFrame(animate);
  }, [isHovered, totalWidth]);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    if (!isMounted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    lastTimeRef.current = Date.now();
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate, isMounted]);

  if (!isMounted) return <div className="w-full py-20" />;

  return (
    <div className="relative w-full overflow-hidden py-10">
      <div
        ref={trackRef}
        className="flex items-center gap-6 will-change-transform"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {[...images, ...images, ...images].map((img, idx) => (
          <ImageCard key={`${img.id}-${idx}`} img={img} isHovered={isHovered} />
        ))}
      </div>

      {/* Edge fade gradients */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white via-transparent to-transparent" />
    </div>
  );
};

export default AbstractImageLooper;
