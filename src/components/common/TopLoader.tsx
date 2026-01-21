'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLenis } from 'lenis/react';

export default function TopLoader() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!pathname) return;

    // Start loader
    setVisible(true);
    setProgress(20);

    // Smooth progress increments
    const step = setInterval(() => {
      setProgress((prev) => (prev < 90 ? prev + 5 : prev));
    }, 150);

    // Finish after route settles
    const done = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 300);
    }, 800);

    return () => {
      clearInterval(step);
      clearTimeout(done);
    };
  }, [pathname]);

  useEffect(() => {
    if (!lenis) return;

    lenis.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 z-[9999] h-[4px] w-full bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 transition-[width] duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
