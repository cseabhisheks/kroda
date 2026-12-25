import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HIGHLIGHTS = [
  {
    badge: 'FULL STACK MERN',
    text: 'DevMagnets by Abhishek Kumar Singh — MongoDB, Express.js, React.js, Node.js & Tailwind CSS.',
    to: '/our-services',
  },
  {
    badge: 'AI CHAT & GROK API',
    text: 'Real-time AI Chat App with memory-based context handling and optimized RESTful APIs.',
    to: '/technology',
  },
  {
    badge: 'DYNAMIC MERN CMS',
    text: 'Database-driven portfolio & web platforms with real-time updates without code changes.',
    to: '/clients',
  },
  {
    badge: 'NOIDA • CSE 9.27 CGPA',
    text: 'B.Tech CSE (MUIT Noida) • Cyber Security (Samatrix) & HTML (IIT Bombay) Certified.',
    to: '/about',
  },
];

export default function TextSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HIGHLIGHTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HIGHLIGHTS[index];

  return (
    <div
      className="bg-[var(--abhi-mist)] border-b border-[#cbd5e1]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="abhi-container py-2 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length)}
          aria-label="Previous highlight"
          className="p-1 text-[var(--abhi-navy)] hover:text-[var(--abhi-blue)] cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <Link
          key={current.badge}
          to={current.to}
          className="flex items-center justify-center gap-2.5 text-center animate-slide-up overflow-hidden"
        >
          <span className="hidden sm:inline-block bg-[var(--abhi-orange)] text-[#0b2545] text-[11px] font-bold px-2 py-0.5 rounded-[2px] tracking-wider shrink-0">
            {current.badge}
          </span>
          <span className="text-[13px] sm:text-[14px] text-[var(--abhi-navy)] font-medium truncate">
            {current.text}
          </span>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-1">
            {HIGHLIGHTS.map((item, idx) => (
              <button
                key={item.badge}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === index ? 'w-4 bg-[var(--abhi-blue)]' : 'w-1.5 bg-[#94a3b8]'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % HIGHLIGHTS.length)}
            aria-label="Next highlight"
            className="p-1 text-[var(--abhi-navy)] hover:text-[var(--abhi-blue)] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
