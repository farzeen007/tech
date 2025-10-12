"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState, memo } from 'react';
import Image from 'next/image';

interface LogoLoopWrapperProps {
  logos: Array<{
    src: string;
    alt: string;
    href?: string;
    title?: string;
  }>;
  speed?: number;
  direction?: 'left' | 'right';
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  className?: string;
}

// Helper function to combine classnames
const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

export const LogoLoopWrapper: React.FC<LogoLoopWrapperProps> = ({
  logos,
  speed = 120,
  direction = 'left',
  logoHeight = 48,
  gap = 40,
  pauseOnHover = true,
  fadeOut = true,
  fadeOutColor = '#ffffff',
  scaleOnHover = true,
  className
}) => {
  return (
    <div className={cx('w-full', className)}>
      <LogoLoop
        logos={logos}
        speed={speed}
        direction={direction}
        logoHeight={logoHeight}
        gap={gap}
        pauseOnHover={pauseOnHover}
        scaleOnHover={scaleOnHover}
        fadeOut={fadeOut}
        fadeOutColor={fadeOutColor}
        ariaLabel="Partner logos"
      />
    </div>
  );
};

interface NodeLogoItem {
  node: React.ReactNode;
  href?: string;
  title?: string;
  ariaLabel?: string;
}

interface ImageLogoItem {
  src: string;
  alt?: string;
  href?: string;
  title?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
}

export type LogoItem = NodeLogoItem | ImageLogoItem;

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right';
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const ANIMATION_CONFIG = {
  SMOOTH_TAU: 0.25,
  MIN_COPIES: 2,
  COPY_HEADROOM: 2,
  RESIZE_DEBOUNCE: 150,
  RAF_THROTTLE: 16.67
} as const;

const toCssLength = (value?: number | string): string | undefined =>
  typeof value === 'number' ? `${value}px` : (value ?? undefined);

const useDebouncedResizeObserver = (
  callback: () => void,
  elements: Array<React.RefObject<Element | null>>,
  dependencies: React.DependencyList,
  delay: number = ANIMATION_CONFIG.RESIZE_DEBOUNCE
) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const debouncedCallback = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        if (mountedRef.current) {
          callback();
        }
      }, delay);
    };

    if (typeof window === 'undefined' || !window.ResizeObserver) {
      if (typeof window !== 'undefined') {
        window.addEventListener('resize', debouncedCallback);
        callback();
        return () => {
          window.removeEventListener('resize', debouncedCallback);
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
      }
      return;
    }

    const observers = elements.map(ref => {
      if (!ref.current) return null;
      const observer = new ResizeObserver(debouncedCallback);
      observer.observe(ref.current);
      return observer;
    });

    callback();

    return () => {
      observers.forEach(observer => observer?.disconnect());
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
};

const useOptimizedImageLoader = (
  seqRef: React.RefObject<HTMLUListElement | null>,
  onLoad: () => void,
  dependencies: React.DependencyList
) => {
  useEffect(() => {
    const images = seqRef.current?.querySelectorAll('img') ?? [];

    if (images.length === 0) {
      onLoad();
      return;
    }

    let loadedCount = 0;
    const totalImages = images.length;

    const handleImageLoad = () => {
      loadedCount += 1;
      if (loadedCount === totalImages) {
        requestAnimationFrame(() => {
          onLoad();
        });
      }
    };

    images.forEach(img => {
      const htmlImg = img as HTMLImageElement;
      if (htmlImg.complete && htmlImg.naturalWidth > 0) {
        handleImageLoad();
      } else {
        htmlImg.addEventListener('load', handleImageLoad, { once: true, passive: true });
        htmlImg.addEventListener('error', handleImageLoad, { once: true, passive: true });
      }
    });

    return () => {
      images.forEach(img => {
        img.removeEventListener('load', handleImageLoad);
        img.removeEventListener('error', handleImageLoad);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
};

const useOptimizedAnimationLoop = (
  trackRef: React.RefObject<HTMLDivElement | null>,
  targetVelocity: number,
  seqWidth: number,
  isHovered: boolean,
  pauseOnHover: boolean
) => {
  const rafRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number | null>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const isRunningRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (seqWidth > 0) {
      offsetRef.current = ((offsetRef.current % seqWidth) + seqWidth) % seqWidth;
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    }

    if (prefersReduced) {
      track.style.transform = 'translate3d(0, 0, 0)';
      isRunningRef.current = false;
      return () => {
        lastTimestampRef.current = null;
      };
    }

    isRunningRef.current = true;

    const animate = (timestamp: number) => {
      if (!isRunningRef.current) return;

      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp;
      }

      const deltaTime = Math.min(
        Math.max(0, timestamp - lastTimestampRef.current) / 1000,
        0.1
      );
      lastTimestampRef.current = timestamp;

      const target = pauseOnHover && isHovered ? 0 : targetVelocity;

      const easingFactor = 1 - Math.exp(-deltaTime / ANIMATION_CONFIG.SMOOTH_TAU);
      velocityRef.current += (target - velocityRef.current) * easingFactor;

      if (seqWidth > 0) {
        let nextOffset = offsetRef.current + velocityRef.current * deltaTime;
        nextOffset = ((nextOffset % seqWidth) + seqWidth) % seqWidth;
        offsetRef.current = nextOffset;

        const translateX = -offsetRef.current;
        track.style.transform = `translate3d(${translateX}px, 0, 0)`;
      }

      if (isRunningRef.current) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      isRunningRef.current = false;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimestampRef.current = null;
    };
  }, [trackRef,targetVelocity, seqWidth, isHovered, pauseOnHover]);
};

const isNodeItem = (item: LogoItem): item is NodeLogoItem => {
  return 'node' in item;
};

const isImageItem = (item: LogoItem): item is ImageLogoItem => {
  return 'src' in item;
};

const LogoItemRenderer = memo<{
  item: LogoItem;
  scaleOnHover: boolean;
}>(({ item, scaleOnHover }) => {
  const content = isNodeItem(item) ? (
    <span
      className={cx(
        'inline-flex items-center',
        'motion-reduce:transition-none',
        scaleOnHover &&
          'transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/item:scale-110'
      )}
      aria-hidden={!!(item.href && !item.ariaLabel)}
    >
      {item.node}
    </span>
  ) : isImageItem(item) ? (
    <Image
      className={cx(
        'block object-contain pointer-events-none',
        'filter grayscale transition-all duration-300 ease-in-out', // grayscale by default + smooth transition
        scaleOnHover &&
          'transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/item:scale-110',
        'group-hover/item:grayscale-0' // remove grayscale on hover
      )}
      style={{ height: 'var(--logoloop-logoHeight)', width: 'auto' }}
      src={item.src}
      alt={item.alt ?? ''}
      title={item.title}
      width={item.width ?? 200}
      height={item.height ?? 200}
      loading="lazy"
      draggable={false}
      unoptimized
    />
  ) : null;

  const itemAriaLabel = isNodeItem(item)
    ? (item.ariaLabel ?? item.title)
    : isImageItem(item)
    ? (item.alt ?? item.title)
    : undefined;

  const inner = item.href ? (
    <a
      className={cx(
        'inline-flex items-center no-underline rounded',
        'transition-opacity duration-200 ease-linear',
        'hover:opacity-80',
        'focus-visible:outline-2 focus-visible:outline-offset-2'
      )}
      href={item.href}
      aria-label={itemAriaLabel || 'logo link'}
      target="_blank"
      rel="noreferrer noopener"
    >
      {content}
    </a>
  ) : (
    content
  );

  return (
    <li
      className={cx(
        'flex-none leading-[1]',
        scaleOnHover && 'overflow-visible group/item'
      )}
      style={{ 
        marginRight: 'var(--logoloop-gap)',
        fontSize: 'var(--logoloop-logoHeight)'
      }}
      role="listitem"
    >
      {inner}
    </li>
  );
});


LogoItemRenderer.displayName = 'LogoItemRenderer';

export const LogoLoop = memo<LogoLoopProps>(
  ({
    logos,
    speed = 120,
    direction = 'left',
    width = '100%',
    logoHeight = 28,
    gap = 32,
    pauseOnHover = true,
    fadeOut = false,
    fadeOutColor,
    scaleOnHover = false,
    ariaLabel = 'Partner logos',
    className,
    style
  }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const seqRef = useRef<HTMLUListElement>(null);

    const [seqWidth, setSeqWidth] = useState<number>(0);
    const [copyCount, setCopyCount] = useState<number>(ANIMATION_CONFIG.MIN_COPIES);
    const [isHovered, setIsHovered] = useState<boolean>(false);

    const targetVelocity = useMemo(() => {
      const magnitude = Math.abs(speed);
      const directionMultiplier = direction === 'left' ? 1 : -1;
      const speedMultiplier = speed < 0 ? -1 : 1;
      return magnitude * directionMultiplier * speedMultiplier;
    }, [speed, direction]);

    const updateDimensions = useCallback(() => {
      const containerWidth = containerRef.current?.clientWidth ?? 0;
      const sequenceRect = seqRef.current?.getBoundingClientRect();
      const sequenceWidth = sequenceRect?.width ?? 0;

      if (sequenceWidth > 0) {
        setSeqWidth(Math.ceil(sequenceWidth));
        const copiesNeeded = Math.ceil(containerWidth / sequenceWidth) + ANIMATION_CONFIG.COPY_HEADROOM;
        setCopyCount(Math.max(ANIMATION_CONFIG.MIN_COPIES, copiesNeeded));
      }
    }, []);

    useDebouncedResizeObserver(updateDimensions, [containerRef, seqRef], [logos, gap, logoHeight]);

    useOptimizedImageLoader(seqRef, updateDimensions, [logos, gap, logoHeight]);

    useOptimizedAnimationLoop(trackRef, targetVelocity, seqWidth, isHovered, pauseOnHover);

    const cssVariables = useMemo(
      () =>
        ({
          '--logoloop-gap': `${gap}px`,
          '--logoloop-logoHeight': `${logoHeight}px`,
          ...(fadeOutColor && { '--logoloop-fadeColor': fadeOutColor })
        }) as React.CSSProperties,
      [gap, logoHeight, fadeOutColor]
    );

    const rootClasses = useMemo(
      () =>
        cx(
          'relative overflow-x-hidden group',
          scaleOnHover && 'py-[calc(var(--logoloop-logoHeight)*0.1)]',
          className
        ),
      [scaleOnHover, className]
    );

    const handleMouseEnter = useCallback(() => {
      if (pauseOnHover) setIsHovered(true);
    }, [pauseOnHover]);

    const handleMouseLeave = useCallback(() => {
      if (pauseOnHover) setIsHovered(false);
    }, [pauseOnHover]);

    const logoLists = useMemo(
      () =>
        Array.from({ length: copyCount }, (_, copyIndex) => (
          <ul
            className="flex items-center"
            key={`copy-${copyIndex}`}
            role="list"
            aria-hidden={copyIndex > 0}
            ref={copyIndex === 0 ? seqRef : undefined}
          >
            {logos.map((item, itemIndex) => (
              <LogoItemRenderer
                key={`${copyIndex}-${itemIndex}`}
                item={item}
                scaleOnHover={scaleOnHover}
              />
            ))}
          </ul>
        )),
      [copyCount, logos, scaleOnHover]
    );

    const containerStyle = useMemo(
      (): React.CSSProperties => ({
        width: toCssLength(width) ?? '100%',
        ...cssVariables,
        ...style
      }),
      [width, cssVariables, style]
    );

    const fadeGradientLeft = fadeOutColor || '#ffffff';
    const fadeGradientRight = fadeOutColor || '#ffffff';

    return (
      <div
        ref={containerRef}
        className={rootClasses}
        style={containerStyle}
        role="region"
        aria-label={ariaLabel}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {fadeOut && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-[1]"
              style={{
                width: 'clamp(24px, 8%, 120px)',
                background: `linear-gradient(to right, ${fadeGradientLeft} 0%, rgba(0,0,0,0) 100%)`
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-[1]"
              style={{
                width: 'clamp(24px, 8%, 120px)',
                background: `linear-gradient(to left, ${fadeGradientRight} 0%, rgba(0,0,0,0) 100%)`
              }}
            />
          </>
        )}

        <div
          className={cx(
            'flex w-max will-change-transform select-none'
          )}
          ref={trackRef}
        >
          {logoLists}
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = 'LogoLoop';