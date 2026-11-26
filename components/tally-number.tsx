'use client';

import { useEffect, useRef, useState } from 'react';
import { formatCount } from '../content/impact';

export function TallyNumber({ value }: { value: number }) {
  const element = useRef<HTMLSpanElement>(null);
  const [animated, setAnimated] = useState<number | null>(null);

  useEffect(() => {
    const node = element.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!node || motion.matches || !('IntersectionObserver' in window) || value === 0) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || motion.matches) return;
      observer.disconnect();
      const start = performance.now();
      setAnimated(0);
      function tick(now: number) {
        const progress = Math.min(1, (now - start) / 820);
        setAnimated(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: .3 });
    observer.observe(node);
    function stop() {
      if (motion.matches) {
        cancelAnimationFrame(frame);
        setAnimated(null);
      }
    }
    motion.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', stop);
    };
  }, [value]);

  return <span ref={element} className="tally-number relative inline-grid max-w-full wrap-anywhere">
    <span className="invisible col-start-1 row-start-1" aria-hidden="true">{formatCount(value)}</span>
    <span className="col-start-1 row-start-1" aria-hidden="true">{formatCount(animated ?? value)}</span>
    <span className="sr-only">{formatCount(value)}</span>
  </span>;
}
