import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, className = '', delay = 0, direction = 'left' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  const dirClass =
    direction === 'right'
      ? 'kroda-reveal-right'
      : direction === 'up'
        ? 'kroda-reveal-up'
        : 'kroda-reveal-left';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${dirClass} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
