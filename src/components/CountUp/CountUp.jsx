import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../utils/motion';

const DURATION = 1400;
const easeOut = (t) => 1 - (1 - t) ** 3;

/**
 * Counts from 0 up to a value such as "10+" the first time it scrolls into view.
 * Screen readers always get the final value.
 */
export default function CountUp({ value, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const [, digits, suffix] = value.match(/^(\d+)(.*)$/) ?? [];
    if (!digits || prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined;

    const target = Number(digits);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start;
      const step = (now) => {
        start ??= now;
        const progress = Math.min((now - start) / DURATION, 1);
        setShown(`${Math.round(easeOut(progress) * target)}${suffix}`);
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      <span className="visually-hidden">{value}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
