'use client';

import React, {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  ReactElement,
  ReactNode,
  RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { gsap as GSAP } from 'gsap';

export interface CardSwapProps {
  width?: number | string;
  height?: number | string;
  cardDistance?: number;
  verticalDistance?: number;
  delay?: number;
  pauseOnHover?: boolean;
  onCardClick?: (idx: number) => void;
  skewAmount?: number;
  easing?: 'linear' | 'elastic';
  children: ReactNode;
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  customClass?: string;
}

// Keep Card markup exactly as before (styles preserved) but make className stable
export const Card = forwardRef<HTMLDivElement, CardProps>(({ customClass, ...rest }, ref) => (
  <div
    ref={ref}
    {...rest}
    className={`absolute top-1/2 left-1/2 rounded-xl border border-gray-200 bg-white shadow-md [will-change:transform] [backface-visibility:hidden] [transform-style:preserve-3d] ${customClass ?? ''} ${rest.className ?? ''}`.trim()}
  />
));
Card.displayName = 'Card';

type CardRef = RefObject<HTMLDivElement | null>;
interface Slot {
  x: number;
  y: number;
  z: number;
  zIndex: number;
}

const makeSlot = (i: number, distX: number, distY: number, total: number): Slot => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i,
});

const placeNow = (el: HTMLElement, slot: Slot, skew: number, gsap?: typeof GSAP | null) => {
  // use gsap if available for higher performance transforms; otherwise use native set
  if (gsap) {
    gsap.set(el, {
      x: slot.x,
      y: slot.y,
      z: slot.z,
      xPercent: -50,
      yPercent: -50,
      skewY: skew,
      transformOrigin: 'center center',
      zIndex: slot.zIndex,
      force3D: true,
    });
  } else {
    // fallback immediate transform to avoid layout shift
    el.style.transform = `translate3d(${slot.x}px, ${slot.y}px, ${slot.z}px) skewY(${skew}deg) translate(-50%,-50%)`;
    el.style.zIndex = String(slot.zIndex);
    el.style.transformOrigin = 'center center';
    // mark will-change already in className
  }
};

const CardSwap: React.FC<CardSwapProps> = ({
  width = 'auto',
  height = 'auto',
  cardDistance = 60,
  verticalDistance = 70,
  delay = 5000,
  pauseOnHover = false,
  onCardClick,
  skewAmount = 6,
  easing = 'elastic',
  children,
}) => {
  // Prefer reduced motion: do not run auto-swap
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  const childArr = useMemo(
    () => Children.toArray(children) as ReactElement<CardProps>[],
    [children],
  );
  const refs = useMemo<CardRef[]>(
    () => childArr.map(() => React.createRef<HTMLDivElement>()),
    [childArr],
  );

  const order = useRef<number[]>(Array.from({ length: childArr.length }, (_, i) => i));
  const container = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<GSAPTimeline | null>(null);
  const intervalRef = useRef<number | null>(null);
  const gsapRef = useRef<typeof gsap | null>(null);
  const [isVisible, setIsVisible] = useState(true); // intersection observer toggles this

  // config derived once
  const config = useMemo(() => {
    if (easing === 'elastic') {
      return {
        ease: 'elastic.out(0.6,0.9)',
        durDrop: 2,
        durMove: 2,
        durReturn: 2,
        promoteOverlap: 0.9,
        returnDelay: 0.05,
      };
    }
    return {
      ease: 'power1.inOut',
      durDrop: 0.8,
      durMove: 0.8,
      durReturn: 0.8,
      promoteOverlap: 0.45,
      returnDelay: 0.2,
    };
  }, [easing]);

  // dynamically import gsap only when needed (client-side)
  useEffect(() => {
    let canceled = false;
    (async () => {
      if (typeof window === 'undefined') return;
      // lazy import
      const mod = await import('gsap');
      if (canceled) return;
      gsapRef.current = mod.default ?? mod;
    })();
    return () => {
      canceled = true;
    };
  }, []);

  // Place cards immediately (layout effect) to avoid visual jumps (CLS)
  useLayoutEffect(() => {
    const total = refs.length;
    refs.forEach((r, i) => {
      const el = r.current;
      if (!el) return;
      // If gsap is present use it to set transforms, otherwise inline set
      placeNow(el, makeSlot(i, cardDistance, verticalDistance, total), skewAmount, gsapRef.current);
    });
  }, [refs, cardDistance, verticalDistance, skewAmount]);

  // core swap implementation (keeps stable reference)
  const swap = useCallback(() => {
    if (!gsapRef.current) {
      // When GSAP not yet loaded, do a simple rotate by changing order and repositioning (cheap)
      const [front, ...rest] = order.current;
      order.current = [...rest, front];
      refs.forEach((refObj, i) => {
        const el = refObj.current;
        if (!el) return;
        const slot = makeSlot(i, cardDistance, verticalDistance, refs.length);
        // schedule on next frame to batch layout
        requestAnimationFrame(() => {
          el.style.transform = `translate3d(${slot.x}px, ${slot.y}px, ${slot.z}px) skewY(${skewAmount}deg) translate(-50%,-50%)`;
          el.style.zIndex = String(slot.zIndex);
        });
      });
      return;
    }

    if (order.current.length < 2) return;

    const [front, ...rest] = order.current;
    const elFront = refs[front].current!;
    if (!elFront) return;

    const gsap = gsapRef.current;
    const tl = gsap.timeline();
    tlRef.current = tl;

    tl.to(elFront, {
      y: '+=500',
      duration: config.durDrop,
      ease: config.ease,
    });

    tl.addLabel('promote', `-=${config.durDrop * config.promoteOverlap}`);

    rest.forEach((idx, i) => {
      const el = refs[idx].current!;
      const slot = makeSlot(i, cardDistance, verticalDistance, refs.length);
      tl.set(el, { zIndex: slot.zIndex }, 'promote');
      tl.to(
        el,
        {
          x: slot.x,
          y: slot.y,
          z: slot.z,
          duration: config.durMove,
          ease: config.ease,
        },
        `promote+=${i * 0.15}`,
      );
    });

    const backSlot = makeSlot(refs.length - 1, cardDistance, verticalDistance, refs.length);
    tl.addLabel('return', `promote+=${config.durMove * config.returnDelay}`);
    tl.call(
      () => {
        gsap.set(elFront, { zIndex: backSlot.zIndex });
      },
      undefined,
      'return',
    );
    tl.to(
      elFront,
      {
        x: backSlot.x,
        y: backSlot.y,
        z: backSlot.z,
        duration: config.durReturn,
        ease: config.ease,
      },
      'return',
    );

    tl.call(() => {
      order.current = [...rest, front];
    });
  }, [cardDistance, verticalDistance, config, refs, skewAmount]);

  // Start/stop interval, and coordinate with visibility and reduced-motion
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    if (!isVisible) return undefined;

    // run one swap immediately to ensure movement
    swap();

    // schedule repeated swaps
    intervalRef.current = window.setInterval(() => {
      swap();
    }, delay);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [delay, isVisible, prefersReducedMotion, swap]);

  // Pause on hover (if requested) using passive listeners and safe play/pause
  useEffect(() => {
    if (!pauseOnHover || !container.current || prefersReducedMotion) return;
    const node = container.current;
    const pause = () => {
      tlRef.current?.pause?.();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    const resume = () => {
      tlRef.current?.play?.();
      if (!intervalRef.current) intervalRef.current = window.setInterval(swap, delay);
    };

    node.addEventListener('mouseenter', pause, { passive: true });
    node.addEventListener('mouseleave', resume, { passive: true });

    return () => {
      node.removeEventListener('mouseenter', pause);
      node.removeEventListener('mouseleave', resume);
    };
  }, [pauseOnHover, delay, swap, prefersReducedMotion]);

  // IntersectionObserver to pause animation when offscreen -> better INP and CPU usage
  useEffect(() => {
    if (typeof window === 'undefined' || !container.current) return;
    const node = container.current;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
          if (!entry.isIntersecting) {
            // pause animations and clear interval
            tlRef.current?.pause?.();
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
          } else {
            tlRef.current?.play?.();
            if (!intervalRef.current && !prefersReducedMotion) {
              intervalRef.current = window.setInterval(swap, delay);
            }
          }
        }
      },
      { threshold: 0.05 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
    };
  }, [delay, swap, prefersReducedMotion]);

  // Resize observer: reposition elements on container/viewport size changes to avoid layout shift
  useEffect(() => {
    if (typeof window === 'undefined' || !container.current) return;
    const node = container.current;
    const ro = new ResizeObserver(() => {
      // reposition immediately to prevent jitter (batch via requestAnimationFrame)
      requestAnimationFrame(() => {
        refs.forEach((r, i) => {
          const el = r.current;
          if (!el) return;
          const slot = makeSlot(i, cardDistance, verticalDistance, refs.length);
          placeNow(el, slot, skewAmount, gsapRef.current);
        });
      });
    });
    ro.observe(node);
    // also observe document body to cover font/resolution changes
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [refs, cardDistance, verticalDistance, skewAmount]);

  // render stable children (avoid re-creating functions inline)
  const rendered = useMemo(
    () =>
      childArr.map((child, i) =>
        isValidElement<CardProps>(child)
          ? cloneElement(child, {
              key: i,
              ref: refs[i],
              style: {
                ...(typeof width === 'number' ? { width } : {}),
                ...(typeof height === 'number' ? { height } : {}),
                ...(child.props.style ?? {}),
              },
              onClick: (e: React.MouseEvent<HTMLDivElement>) => {
                child.props.onClick?.(e);
                onCardClick?.(i);
              },
            } as CardProps & React.RefAttributes<HTMLDivElement>)
          : child,
      ),
    [childArr, refs, width, height, onCardClick],
  );

  return (
    <div
      ref={container}
      className="relative mx-auto flex items-center justify-center overflow-visible perspective-[700px]"
      style={{
        width: typeof width === 'number' ? width : '100%',
        height: typeof height === 'number' ? height : '100%',
        minHeight: typeof height === 'number' ? height : '400px',
      }}
      // accessibility: if user prefers reduced motion, do not auto-rotate
      aria-hidden={prefersReducedMotion ? 'true' : undefined}
    >
      {rendered}
    </div>
  );
};

export default React.memo(CardSwap);
