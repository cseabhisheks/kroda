import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Globe,
  Cpu,
  Pencil,
  Users,
  UserCheck,
  MapPin,
  Warehouse,
  Map,
  Building2,
  Headphones,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Building,
  Factory,
  Briefcase,
} from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import Reveal from '../components/Reveal';
import CardIcon from '../components/CardIcon';
import {
  COMPANY_INFO,
  HOME_STATS,
  NETWORK_STATS,
  SERVICE_DIVISIONS,
  INDUSTRIES,
  CLIENTS,
  BUILTIN_TECHNOLOGIES,
} from '../data/abhiData';
import { useSite } from '../context/SiteContext';

const HERO_SLIDES = [
  {
    headline: COMPANY_INFO.tagline,
    subtitle: COMPANY_INFO.heroSubtitle,
  },
  {
    headline: 'Portfolio Website (MERN CMS)',
    subtitle: 'Database-driven content management with structured schemas for skills, education, and projects—updatable without code changes.',
  },
  {
    headline: 'AI Chat App (MERN + Grok API)',
    subtitle: 'Real-time conversational AI application with memory-based context handling, RESTful APIs, and responsive React UI.',
  },
  {
    headline: 'Abhishek Kumar Singh • Noida',
    subtitle: 'B.Tech CSE (9.27 CGPA) • Java, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB, SQL & Tailwind CSS.',
  },
];

export default function HomePage() {
  const { settings, isAdmin } = useSite();
  const [selectedSlug, setSelectedSlug] = useState(SERVICE_DIVISIONS[0].slug);
  const heroSlidesImages = [
    ...(Array.isArray(settings.images.heroBannerUrls) ? settings.images.heroBannerUrls : []),
    ...(settings.images.heroBannerUrl &&
    !(settings.images.heroBannerUrls || []).includes(settings.images.heroBannerUrl)
      ? [settings.images.heroBannerUrl]
      : []),
  ].filter(Boolean);

  const slideCount = Math.max(HERO_SLIDES.length, heroSlidesImages.length);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % slideCount);
    }, 5000);
    return () => clearInterval(timer);
  }, [slideCount]);

  const currentHero = HERO_SLIDES[heroIndex % HERO_SLIDES.length];
  const currentHeroImage =
    heroSlidesImages.length > 0 ? heroSlidesImages[heroIndex % heroSlidesImages.length] : '';
  const selectedDivision =
    SERVICE_DIVISIONS.find((d) => d.slug === selectedSlug) || SERVICE_DIVISIONS[0];

  const divisionImageUrl = settings.images.divisionImages?.[selectedDivision.slug];
  const lifeImageUrl = settings.images.lifeAtAbhiImageUrl;

  const clientMarqueeRef = useRef(null);
  const marqueePausedRef = useRef(false);

  const allHomeClients = [
    ...CLIENTS.filter(
      (c) => !(settings.customContent?.hiddenBuiltins?.clients || []).includes(c.name)
    ),
    ...(settings.customContent?.clients || []),
  ];

  useEffect(() => {
    const el = clientMarqueeRef.current;
    if (!el || allHomeClients.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId;
    const speedPxPerFrame = 0.7;

    const step = () => {
      if (!marqueePausedRef.current && el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += speedPxPerFrame;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [allHomeClients.length]);

  return (
    <div>
      {/* Intro Video Section (from public folder, header overlays on top until scroll) */}
      <section className="relative w-full h-screen min-h-[500px] sm:min-h-[540px] overflow-hidden bg-[var(--abhi-navy)] flex items-center">
        <video
          src="/WhatsApp%20Video%202026-12-25%20at%203.07.53%20PM.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2545]/90 via-[#0b2545]/65 to-[#0b2545]/45 pointer-events-none" />
        <div className="w-full abhi-container relative z-10 pt-24 pb-10 sm:pb-12 flex flex-col items-start text-left gap-4 sm:gap-5 animate-slide-up">
          <div className="flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-[13px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-slate-200 font-medium">
            <span className="w-6 sm:w-8 h-[2px] bg-[var(--abhi-orange)] shrink-0" />
            <span>DevMagnets &bull; Abhishek Kumar Singh &bull; Full Stack MERN Developer</span>
          </div>

          <h1 className="font-heading text-[34px] sm:text-[64px] lg:text-[74px] font-bold leading-[1.04] tracking-tight uppercase">
            <span className="block text-slate-200">CODE,</span>
            <span className="block text-[var(--abhi-orange)]">ENGINEERED.</span>
          </h1>

          <p className="text-[15px] sm:text-[18px] text-slate-100 max-w-2xl leading-relaxed">
            Building scalable MERN stack web applications, RESTful APIs, database-driven CMS
            platforms, and AI-integrated systems with React.js, Node.js, Express.js, MongoDB,
            and Tailwind CSS.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto">
            <Link
              to="/our-services"
              className="w-full sm:w-auto justify-center bg-[var(--abhi-orange)] hover:opacity-90 text-[#0b2545] font-semibold text-[13px] sm:text-[14px] tracking-wider uppercase px-5 sm:px-6 py-3 sm:py-3.5 rounded-[4px] inline-flex items-center gap-2 transition-opacity"
            >
              Explore Our Services <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/request-a-quote"
              className="w-full sm:w-auto justify-center text-center border border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold text-[13px] sm:text-[14px] tracking-wider uppercase px-5 sm:px-6 py-3 sm:py-3.5 rounded-[4px] transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 01 - Main Banner with Auto-Sliding Images & Text */}
      <section className="bg-[var(--abhi-navy)] text-white relative overflow-hidden transition-colors">
        {heroSlidesImages.map((imgUrl, idx) => {
          const isCurrent = idx === heroIndex % heroSlidesImages.length;
          return (
            <div
              key={`${imgUrl}-${idx}`}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                isCurrent ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `linear-gradient(rgba(11,37,69,0.72), rgba(11,37,69,0.82)), url(${imgUrl})`,
              }}
            />
          );
        })}
        <div className="abhi-container relative z-10 pt-24 pb-16 sm:pt-36 sm:pb-20 flex flex-col items-start gap-5">
          {isAdmin && (
            <Link
              to="/admin?tab=images"
              className="inline-flex items-center gap-1.5 bg-[var(--abhi-orange)] text-[#0b2545] text-[12px] font-medium px-3 py-1.5 rounded-[4px]"
            >
              <Pencil className="w-3.5 h-3.5" /> Edit Hero Slides ({heroSlidesImages.length})
            </Link>
          )}
          <div key={heroIndex} className="animate-slide-up flex flex-col gap-4 max-w-3xl">
            <h1 className="font-heading text-[38px] sm:text-[56px] font-medium leading-tight">
              {currentHero.headline}
            </h1>
            <p className="text-[17px] sm:text-[18px] text-slate-100">
              {currentHero.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/our-services"
              className="bg-[var(--abhi-orange)] hover:opacity-90 text-[#0b2545] font-medium text-[15px] px-6 py-3.5 rounded-[4px] transition-colors"
            >
              Explore our services
            </Link>
            <Link
              to="/request-a-quote"
              className="border border-white/40 hover:border-white text-white text-[15px] px-6 py-3.5 rounded-[4px] transition-colors"
            >
              Request a Quote
            </Link>
          </div>
          <div className="flex items-center gap-2 pt-3" aria-label="Hero slider controls">
            {Array.from({ length: slideCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setHeroIndex(idx)}
                aria-label={`Hero slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === heroIndex ? 'w-8 bg-[var(--abhi-orange)]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 01 - Company Introduction ("Who we are" Figma 4:2) */}
      <section className="bg-white">
        <Reveal className="abhi-container py-10 flex flex-col gap-4">
          <h2 className="font-heading text-[26px] sm:text-[28px] font-medium text-[#0b2545]">
            Who we are
          </h2>
          <p className="text-[17px] text-[#222] leading-relaxed max-w-5xl">
            {COMPANY_INFO.name} is the full-stack engineering studio &amp; portfolio led by{' '}
            <strong>{COMPANY_INFO.founderName}</strong> (B.Tech CSE, 9.27 CGPA, Noida). Skilled in
            MERN stack development with hands-on experience in building scalable web applications,
            RESTful APIs, database-driven CMS platforms, and AI-integrated systems using Grok API.
          </p>
        </Reveal>
      </section>

      {/* Stats Grid (Figma 1:73) */}
      <section className="bg-white">
        <Reveal className="abhi-container py-8 sm:py-12" delay={80}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {HOME_STATS.map((stat, idx) => {
              const statIcons = [Users, UserCheck, MapPin, Warehouse];
              const StatIcon = statIcons[idx % statIcons.length];
              return (
                <div
                  key={stat.label}
                  className="bg-white border border-[#cbd5e1] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5 abhi-card-lift"
                >
                  <CardIcon icon={StatIcon} />
                  <div className="flex flex-col gap-0.5">
                    <p className="font-heading text-[19px] sm:text-[22px] font-medium text-[#0b2545]">
                      <AnimatedCounter value={stat.value} />
                    </p>
                    <p className="text-[13px] sm:text-[15px] text-[#222] leading-snug">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Our Services / Businesses Interactive Showcase (Figma 1:87) */}
      <section className="bg-white">
        <Reveal className="abhi-container py-12" delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Index */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <h2 className="font-heading text-[28px] font-medium text-[#0b2545] mb-2">
                Our services
              </h2>
              {SERVICE_DIVISIONS.map((div) => {
                const active = div.slug === selectedDivision.slug;
                return (
                  <button
                    key={div.slug}
                    type="button"
                    onClick={() => setSelectedSlug(div.slug)}
                    className={`text-left font-heading text-[16px] py-2 px-3 border-l-2 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f7941d] text-[#1b75bc] font-medium bg-[#f2f5f9]'
                        : 'border-transparent text-[#0b2545] hover:text-[#1b75bc]'
                    }`}
                  >
                    {div.title}
                  </button>
                );
              })}
            </div>

            {/* Middle Visual Panel */}
            <div className="lg:col-span-4 bg-[#c9d8ea] border border-[#cbd5e1] h-[230px] sm:h-[300px] p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
              {divisionImageUrl && (
                <img
                  src={divisionImageUrl}
                  alt={selectedDivision.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[#0b2545] bg-white/85 px-2.5 py-1 uppercase tracking-wider">
                  {selectedDivision.photoLabel}
                </span>
                {isAdmin && (
                  <Link
                    to="/admin?tab=images"
                    className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[12px] font-medium px-2.5 py-1 rounded-[4px]"
                  >
                    <Pencil className="w-3 h-3" /> Edit Image
                  </Link>
                )}
              </div>
              <div className="relative z-10 flex flex-wrap gap-2">
                {selectedDivision.subServices.slice(0, 4).map((sub) => (
                  <span
                    key={sub.slug}
                    className="bg-white/90 text-[#0b2545] text-[13px] px-2.5 py-1 border border-[#cbd5e1]"
                  >
                    {sub.title}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Summary */}
            <div className="lg:col-span-4 flex flex-col gap-4 items-start">
              <h3 className="font-heading text-[22px] font-medium text-[#0b2545]">
                {selectedDivision.title}
              </h3>
              <p className="text-[15px] text-[#222] leading-relaxed">
                {selectedDivision.summary}
              </p>
              <ul className="text-[14px] text-[#222] flex flex-col gap-1.5">
                {selectedDivision.highlights.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#f7941d] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={`/services/${selectedDivision.slug}`}
                className="bg-[#1b75bc] hover:bg-[#145d96] text-white text-[15px] px-6 py-3.5 rounded-[4px] transition-colors inline-flex items-center gap-2"
              >
                View division <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Engineering Stack & Reach */}
      <section className="bg-[#0b2545] text-white">
        <Reveal className="abhi-container py-12 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-heading text-[28px] sm:text-[32px] font-medium">
              Engineering &amp; Technical Depth
            </h2>
            <Link to="/about/network" className="text-[15px] text-[#f7941d] hover:underline">
              Explore full tech stack &amp; education →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {NETWORK_STATS.map((stat, idx) => {
              const netIcons = [Map, Building2, Headphones];
              const NetIcon = netIcons[idx % netIcons.length];
              return (
                <div key={stat.label} className="bg-white border border-[#cbd5e1] p-4 flex items-center gap-3.5 abhi-card-lift">
                  <CardIcon icon={NetIcon} />
                  <div className="flex flex-col gap-0.5">
                    <p className="font-heading text-[22px] font-medium text-[#0b2545]">
                      <AnimatedCounter value={stat.value} />
                    </p>
                    <p className="text-[15px] text-[#222]">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Industries We Serve (Figma 1:116) */}
      <section className="bg-white">
        <Reveal className="abhi-container py-12 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-[28px] sm:text-[32px] font-medium text-[#0b2545]">
              Industries we serve
            </h2>
            <Link to="/industries" className="text-[15px] text-[#1b75bc] hover:underline">
              All industries →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {[
              ...INDUSTRIES.filter(
                (ind) => !(settings.customContent?.hiddenBuiltins?.industries || []).includes(ind.id)
              ),
              ...(settings.customContent?.industries || []),
            ].map((ind) => {
              const indIcons = {
                'financial-services': Landmark,
                healthcare: HeartPulse,
                ecommerce: ShoppingBag,
                government: Building,
                technology: Cpu,
                manufacturing: Factory,
              };
              const IconComp = indIcons[ind.id] || Building2;
              const imgUrl = ind.imageUrl || settings.images.industryImages?.[ind.id];
              return (
                <Link
                  key={ind.id}
                  to="/industries"
                  className="bg-white border border-[#cbd5e1] hover:border-[#1b75bc] flex flex-col overflow-hidden transition-colors abhi-card-lift"
                >
                  <div className={`w-full h-20 sm:h-24 border-b border-[#cbd5e1] flex items-center justify-center overflow-hidden ${imgUrl ? 'bg-white p-2' : 'bg-[#c9d8ea]'}`}>
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={ind.title}
                        className="max-w-full max-h-full w-auto h-auto object-contain"
                      />
                    ) : (
                      <IconComp className="w-6 h-6 sm:w-7 sm:h-7 text-[#0b2545]/40" />
                    )}
                  </div>
                  <div className="p-3 sm:p-4">
                    <p className="text-[14px] sm:text-[16px] text-[#222] font-medium leading-snug">{ind.title}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Technology and Strengths (Figma 1:131) */}
      <section className="bg-white">
        <Reveal className="abhi-container py-12 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-[28px] sm:text-[32px] font-medium text-[#0b2545]">
              Technology and strengths
            </h2>
            <Link to="/technology" className="text-[15px] text-[#1b75bc] hover:underline">
              Explore technology →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BUILTIN_TECHNOLOGIES.filter(
              (t) => !(settings.customContent?.hiddenBuiltins?.technologies || []).includes(t.id)
            ).map((tech) => (
              <Link
                key={tech.id}
                to={tech.linkTo}
                className="bg-white border border-[#cbd5e1] hover:border-[#1b75bc] p-5 flex items-start gap-3 transition-colors abhi-card-lift"
              >
                <ShieldCheck className="w-5 h-5 text-[#1b75bc] shrink-0 mt-0.5" />
                <span className="text-[16px] text-[#222]">{tech.homeLabel || tech.title}</span>
              </Link>
            ))}
            {(settings.customContent?.technologies || []).map((tech) => (
              <Link
                key={tech.id || tech.title}
                to={tech.linkTo || '/technology'}
                className="bg-white border border-[#cbd5e1] hover:border-[#1b75bc] p-5 flex items-start gap-3 transition-colors abhi-card-lift"
              >
                <Globe className="w-5 h-5 text-[#1b75bc] shrink-0 mt-0.5" />
                <span className="text-[16px] text-[#222]">{tech.title}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Our Clients (Figma 1:140) */}
      <section className="bg-[#f2f5f9]">
        <Reveal className="abhi-container py-12 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-[28px] sm:text-[32px] font-medium text-[#0b2545]">
              Featured Projects &amp; Builds
            </h2>
            <Link to="/clients" className="text-[15px] text-[#1b75bc] hover:underline">
              See all projects →
            </Link>
          </div>
          <div
            ref={clientMarqueeRef}
            data-no-slide
            onMouseEnter={() => {
              marqueePausedRef.current = true;
            }}
            onMouseLeave={() => {
              marqueePausedRef.current = false;
            }}
            onTouchStart={() => {
              marqueePausedRef.current = true;
            }}
            onTouchEnd={() => {
              marqueePausedRef.current = false;
            }}
            className="overflow-x-auto abhi-scrollbar-hidden pb-1"
          >
            <div className="flex gap-4 w-max">
              {[...allHomeClients, ...allHomeClients].map((client, idx) => {
                const imgUrl = client.imageUrl || settings.images.clientImages?.[client.name];
                return (
                  <div
                    key={`${client.id || client.name}-${idx}`}
                    className="w-[165px] sm:w-[210px] shrink-0 bg-white border border-[#cbd5e1] flex flex-col overflow-hidden abhi-card-lift"
                  >
                    <div
                      className={`w-full h-20 sm:h-24 border-b border-[#cbd5e1] flex items-center justify-center overflow-hidden ${
                        imgUrl ? 'bg-white p-2' : 'bg-[#c9d8ea]'
                      }`}
                    >
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={client.name}
                          className="max-w-full max-h-full w-auto h-auto object-contain"
                        />
                      ) : (
                        <Briefcase className="w-6 h-6 sm:w-7 sm:h-7 text-[#0b2545]/40" />
                      )}
                    </div>
                    <div className="p-3 sm:p-4">
                      <p className="text-[14px] sm:text-[16px] font-medium text-[#222] truncate">{client.name}</p>
                      <p className="text-[12px] sm:text-[13px] text-[#64748b] mt-0.5 truncate">{client.category}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Founder & Engineering Culture */}
      <section className="bg-white">
        <Reveal className="abhi-container py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 bg-[#c9d8ea] border border-[#cbd5e1] h-[290px] p-6 flex flex-col justify-between relative overflow-hidden">
              {lifeImageUrl && (
                <img
                  src={lifeImageUrl}
                  alt="Abhishek Kumar Singh — DevMagnets"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-[14px] text-[#0b2545] bg-white/85 px-2.5 py-1 font-medium">
                  Founder &amp; Lead Engineer
                </span>
                {isAdmin && (
                  <Link
                    to="/admin?tab=images"
                    className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[12px] font-medium px-2.5 py-1 rounded-[4px]"
                  >
                    <Pencil className="w-3 h-3" /> Edit Image
                  </Link>
                )}
              </div>
              <p className="relative z-10 font-heading text-[18px] text-[#0b2545] bg-white/85 p-3 border border-[#cbd5e1]">
                Abhishek Kumar Singh • B.Tech CSE (9.27 CGPA) • Noida, Sec-49
              </p>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-3">
              <h2 className="font-heading text-[28px] sm:text-[32px] font-medium text-[#0b2545]">
                Engineering at DevMagnets
              </h2>
              <div className="border-t border-[#cbd5e1] py-3 text-[16px] text-[#222]">
                Hands-on MERN stack architecture, RESTful APIs, and AI-integrated systems (Grok API)
              </div>
              <div className="border-t border-[#cbd5e1] py-3 text-[16px] text-[#222]">
                Certified in Cyber Security (Samatrix Consulting) &amp; HTML Training (IIT Bombay)
              </div>
              <div className="border-t border-[#cbd5e1] pt-4">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 text-[#1b75bc] font-medium text-[16px] hover:underline"
                >
                  Open for SDE / Full Stack roles &amp; collaborations <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
