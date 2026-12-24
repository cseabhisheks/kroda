import { useEffect, useRef, useState } from 'react';

function parseCounterValue(raw) {
  const str = String(raw ?? '');
  const hasCommas = str.includes(',');
  const suffixMatch = str.match(/[^0-9,.\s]+$/);
  const suffix = suffixMatch ? suffixMatch[0] : '';
  const numeric = Number.parseInt(str.replace(/[^0-9]/g, ''), 10);
  return {
    target: Number.isFinite(numeric) ? numeric : 0,
    hasCommas,
    suffix,
  };
}

export default function AnimatedCounter({ value, duration = 1400 }) {
  const { target, hasCommas, suffix } = parseCounterValue(value);
  const [displayValue, setDisplayValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  useEffect(() => {
    if (!started) return;
    let rafId = 0;
    let startTime = null;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, duration]);

  const formatted = hasCommas ? displayValue.toLocaleString('en-IN') : String(displayValue);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}
