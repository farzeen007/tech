'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';

interface ImageItem {
  id: number;
  url: string;
  width: number;
  height: number;
  color: string;
}

interface ImagesByRow {
  row1: ImageItem[];
  row2: ImageItem[];
  row3: ImageItem[];
}

const ANIMATION_CONFIG = {
  BASE_SPEED: 80,
  ROW_SPEEDS: [1, -1.2, 0.8],
  RAF_THROTTLE: 16.67,
  LOOP_COPIES: 3,
  GAP: 24,
} as const;

const ImageCard = React.memo<{
  img: ImageItem;
  idx: number;
  rowNumber: number;
  isHovered: boolean;
}>(({ img, idx, rowNumber, isHovered }) => {
  return (
    <div
      className={`relative flex-shrink-0 transform overflow-hidden rounded-xl transition-transform duration-300 ease-out ${isHovered ? 'scale-95' : 'scale-100'} border-2 border-white/20 shadow-lg will-change-transform hover:z-10 hover:scale-110 hover:-rotate-1`}
      style={{
        width: `${img.width}px`,
        height: `${img.height}px`,
        animation: `float${rowNumber} ${2 + (idx % 3) * 0.5}s ease-in-out infinite`,
        animationDelay: `${idx * 0.15}s`,
        contain: 'layout style paint',
      }}
    >
      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 ${img.color} pointer-events-none opacity-20 mix-blend-overlay`}
      />

      {/* Diagonal lines pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(255,255,255,0.3) 10px,
            rgba(255,255,255,0.3) 11px
          )`,
        }}
      />

      {/* Image with Next.js optimization */}
      <Image
        src={img.url}
        alt={`Gallery ${img.id}`}
        width={img.width}
        height={img.height}
        className="h-full w-full object-cover"
        loading="lazy"
        quality={75}
        placeholder="blur"
        blurDataURL={`data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iIzMzMzMzMyIvPjwvc3ZnPg==`}
        sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 400px"
        draggable={false}
        unoptimized
      />

      {/* Row indicator */}
      <div className="pointer-events-none absolute top-2 right-2 rounded-full bg-black/60 px-3 py-1 backdrop-blur-sm">
        <span className="text-xs font-bold text-white">R{rowNumber}</span>
      </div>

      {/* Glow effect */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/30 opacity-0 transition-opacity duration-300 hover:opacity-100" />
    </div>
  );
});

ImageCard.displayName = 'ImageCard';

const LoopRow = React.memo<{
  images: ImageItem[];
  rowNumber: number;
  speed: number;
  offset: number;
  isHovered: boolean;
}>(({ images, rowNumber, speed, offset, isHovered }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const tripledImages = useMemo(() => [...images, ...images, ...images], [images]);

  const totalWidth = useMemo(
    () => images.reduce((sum, img) => sum + img.width + ANIMATION_CONFIG.GAP, 0),
    [images],
  );

  const transformValue = useMemo(() => {
    let rowOffset = (offset * speed) % totalWidth;
    if (speed < 0) {
      rowOffset = totalWidth + rowOffset;
    }
    return `translate3d(-${rowOffset}px, 0, 0)`;
  }, [offset, speed, totalWidth]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = transformValue;
    }
  }, [transformValue]);

  return (
    <div className="relative h-full overflow-hidden">
      <div
        ref={trackRef}
        className="absolute top-0 left-0 flex h-full items-center gap-6 will-change-transform"
        style={{
          contain: 'layout style paint',
        }}
      >
        {tripledImages.map((img, idx) => (
          <ImageCard
            key={`${img.id}-${idx}`}
            img={img}
            idx={idx}
            rowNumber={rowNumber}
            isHovered={isHovered}
          />
        ))}
      </div>
    </div>
  );
});

LoopRow.displayName = 'LoopRow';

const AbstractImageLooper: React.FC = () => {
  const [offset, setOffset] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(Date.now());

  const imagesByRow = useMemo<ImagesByRow>(
    () => ({
      row1: [
        {
          id: 1,
          url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=250',
          width: 300,
          height: 250,
          color: 'bg-purple-500',
        },
        {
          id: 2,
          url: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=300',
          width: 400,
          height: 300,
          color: 'bg-blue-500',
        },
        {
          id: 3,
          url: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=350&h=280',
          width: 350,
          height: 280,
          color: 'bg-pink-500',
        },
        {
          id: 4,
          url: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=320&h=240',
          width: 320,
          height: 240,
          color: 'bg-teal-500',
        },
        {
          id: 5,
          url: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=380&h=290',
          width: 380,
          height: 290,
          color: 'bg-orange-500',
        },
      ],
      row2: [
        {
          id: 6,
          url: 'https://images.unsplash.com/photo-1557682268-e3955ed5d83f?w=360&h=320',
          width: 360,
          height: 320,
          color: 'bg-indigo-500',
        },
        {
          id: 7,
          url: 'https://images.unsplash.com/photo-1618005198920-f0cb2d7238e8?w=330&h=260',
          width: 330,
          height: 260,
          color: 'bg-green-500',
        },
        {
          id: 8,
          url: 'https://images.unsplash.com/photo-1557682260-96773eb01377?w=390&h=310',
          width: 390,
          height: 310,
          color: 'bg-red-500',
        },
        {
          id: 9,
          url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=340&h=270',
          width: 340,
          height: 270,
          color: 'bg-yellow-500',
        },
        {
          id: 10,
          url: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=370&h=300',
          width: 370,
          height: 300,
          color: 'bg-cyan-500',
        },
      ],
      row3: [
        {
          id: 11,
          url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=310&h=280',
          width: 310,
          height: 280,
          color: 'bg-rose-500',
        },
        {
          id: 12,
          url: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=420&h=330',
          width: 420,
          height: 330,
          color: 'bg-violet-500',
        },
        {
          id: 13,
          url: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=345&h=250',
          width: 345,
          height: 250,
          color: 'bg-fuchsia-500',
        },
        {
          id: 14,
          url: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=385&h=295',
          width: 385,
          height: 295,
          color: 'bg-lime-500',
        },
        {
          id: 15,
          url: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=355&h=285',
          width: 355,
          height: 285,
          color: 'bg-emerald-500',
        },
      ],
    }),
    [],
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const animate = useCallback(() => {
    if (isHovered) {
      rafRef.current = requestAnimationFrame(animate);
      return;
    }

    const currentTime = Date.now();
    const delta = Math.min((currentTime - lastTimeRef.current) / 1000, 0.1);
    lastTimeRef.current = currentTime;

    setOffset((prev) => prev + ANIMATION_CONFIG.BASE_SPEED * delta);
    rafRef.current = requestAnimationFrame(animate);
  }, [isHovered]);

  useEffect(() => {
    if (!isMounted) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    lastTimeRef.current = Date.now();
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isMounted, animate]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    lastTimeRef.current = Date.now();
  }, []);

  if (!isMounted) {
    return <div className="h-screen w-full" />;
  }

  return (
    <div
      className="relative h-screen w-full overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative flex h-full w-full flex-col justify-center gap-8 py-5">
        <div className="relative flex-1">
          <LoopRow
            images={imagesByRow.row1}
            rowNumber={1}
            speed={ANIMATION_CONFIG.ROW_SPEEDS[0]}
            offset={offset}
            isHovered={isHovered}
          />
        </div>

        <div className="relative flex-1">
          <LoopRow
            images={imagesByRow.row2}
            rowNumber={2}
            speed={ANIMATION_CONFIG.ROW_SPEEDS[1]}
            offset={offset}
            isHovered={isHovered}
          />
        </div>

        <div className="relative flex-1">
          <LoopRow
            images={imagesByRow.row3}
            rowNumber={3}
            speed={ANIMATION_CONFIG.ROW_SPEEDS[2]}
            offset={offset}
            isHovered={isHovered}
          />
        </div>
      </div>

      {/* Edge fade gradients - GPU accelerated */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white via-transparent to-transparent"
        style={{ contain: 'layout style paint' }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white via-transparent to-transparent"
        style={{ contain: 'layout style paint' }}
      />

      <style jsx>{`
        @keyframes float1 {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        @keyframes float2 {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes float3 {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
};

export default AbstractImageLooper;
