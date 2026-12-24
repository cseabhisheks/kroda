import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HIGHLIGHTS = [
  {
    badge: 'PAN-INDIA NETWORK',
    text: '5,500+ direct & indirect workforce operating across 29 states and 8,000+ pin codes.',
    to: '/about/network',
  },
  {
    badge: 'FIELD VERIFICATION',
    text: '2,500+ field executives equipped with GPS-locked, anti-fraud Android verification apps.',
    to: '/technology/verification-platform',
  },
  {
    badge: 'CONTACT CENTRE',
    text: '300+ multilingual contact centre seats for inbound, outbound, tele-sales & retention.',
    to: '/services/contact-centre-solutions',
  },
  {
    badge: '3PL & RECORDS',
    text: '2,00,000 sq. ft. 3PL warehousing across 13 states + 1,25,000-box Bhiwandi records facility.',
    to: '/services/third-party-logistics',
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
      className="bg-[var(--kroda-mist)] border-b border-[#cbd5e1]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="kroda-container py-2 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length)}
          aria-label="Previous highlight"
          className="p-1 text-[var(--kroda-navy)] hover:text-[var(--kroda-blue)] cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <Link
          key={current.badge}
          to={current.to}
          className="flex items-center justify-center gap-2.5 text-center animate-slide-up overflow-hidden"
        >
          <span className="hidden sm:inline-block bg-[var(--kroda-orange)] text-[#0b2545] text-[11px] font-bold px-2 py-0.5 rounded-[2px] tracking-wider shrink-0">
            {current.badge}
          </span>
          <span className="text-[13px] sm:text-[14px] text-[var(--kroda-navy)] font-medium truncate">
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
                  idx === index ? 'w-4 bg-[var(--kroda-blue)]' : 'w-1.5 bg-[#94a3b8]'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % HIGHLIGHTS.length)}
            aria-label="Next highlight"
            className="p-1 text-[var(--kroda-navy)] hover:text-[var(--kroda-blue)] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
