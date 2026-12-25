import { Link } from 'react-router-dom';
import {
  Pencil,
  Users,
  UserCheck,
  MapPin,
  Warehouse,
  Target,
  Eye,
  Award,
  Sliders,
  TrendingDown,
  Cpu,
  Maximize2,
  MessageSquare,
  Compass,
  Settings,
  TrendingUp,
  UserCircle2,
  Map,
  Building2,
  Headphones,
  Globe,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import HeroBannerWithImage from '../components/HeroBannerWithImage';
import AnimatedCounter from '../components/AnimatedCounter';
import Reveal from '../components/Reveal';
import CardIcon from '../components/CardIcon';
import { useSite } from '../context/SiteContext';
import {
  COMPANY_INFO,
  CORE_VALUES,
  WHY_CHOOSE_US,
  APPROACH_STEPS,
  LEADERSHIP,
  NETWORK_STATS,
  HOME_STATS,
  EDUCATION,
  SKILLS_GROUPS,
  CERTIFICATES,
} from '../data/abhiData';

export function AboutOverviewPage() {
  const { settings, isAdmin } = useSite();
  const aboutHeroImageUrl = settings.images.aboutHeroImageUrl;
  const aboutImageUrl = settings.images.aboutImageUrl;

  return (
    <div>
      {/* Hero Section with About Background Image */}
      <section className="bg-[var(--abhi-navy)] text-white relative overflow-hidden">
        {aboutHeroImageUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(11,37,69,0.78), rgba(11,37,69,0.88)), url(${aboutHeroImageUrl})`,
            }}
          />
        )}
        <div className="abhi-container relative z-10 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-4 animate-slide-up">
            <nav aria-label="Breadcrumb" className="text-[12px] sm:text-[14px] text-slate-300 flex items-center gap-2">
              <Link to="/" className="hover:text-[#f7941d]">
                Home
              </Link>
              <span>/</span>
              <span className="text-white">About Us</span>
            </nav>
            <h1 className="font-heading text-[30px] sm:text-[48px] font-medium leading-tight">
              About DevMagnets
            </h1>
            <p className="text-[15px] sm:text-[17px] text-slate-200 max-w-2xl leading-relaxed">
              Founded by Abhishek Kumar Singh — Full Stack MERN Developer (B.Tech CSE, 9.27 CGPA,
              Noida) building scalable web applications, RESTful APIs, and AI-integrated systems.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/our-services"
                className="bg-[var(--abhi-orange)] hover:opacity-90 text-[#0b2545] font-medium text-[14px] px-5 py-3 rounded-[4px]"
              >
                Explore Our Services →
              </Link>
              <Link
                to="/request-a-quote"
                className="border border-white/40 hover:border-white hover:bg-white/10 text-white text-[14px] font-medium px-5 py-3 rounded-[4px]"
              >
                Partner With Us
              </Link>
              {isAdmin && (
                <Link
                  to="/admin/manage?tab=images&section=brand"
                  className="inline-flex items-center gap-1.5 bg-white text-[#0b2545] text-[13px] font-medium px-3.5 py-2.5 rounded-[4px]"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit Hero Image
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#0d1c30]/70 border border-white/20 h-56 sm:h-72 relative overflow-hidden flex items-center justify-center">
              {aboutHeroImageUrl ? (
                <img
                  src={aboutHeroImageUrl}
                  alt="About Abhi"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-300 px-4 text-center">
                  <Building2 className="w-10 h-10 text-[#f7941d]" />
                  <span className="text-[13px]">
                    Upload an About Hero Image in Admin &rarr; Images &amp; Hero Slides
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <Reveal className="abhi-container py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 bg-[#c9d8ea] border border-[#cbd5e1] h-[220px] sm:h-[290px] p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
              {aboutImageUrl && (
                <img
                  src={aboutImageUrl}
                  alt="Abhi Corporate Offices"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-[14px] text-[#0b2545] bg-white/85 px-2.5 py-1 font-medium">
                  {COMPANY_INFO.founderName}
                </span>
                {isAdmin && (
                  <Link
                    to="/admin/manage?tab=images&section=about"
                    className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[12px] font-medium px-2.5 py-1 rounded-[4px]"
                  >
                    <Pencil className="w-3 h-3" /> Edit Image
                  </Link>
                )}
              </div>
              <div className="relative z-10 text-[14px] text-[#0b2545] bg-white/85 p-3 border border-[#cbd5e1]">
                <p className="font-semibold">{COMPANY_INFO.name} • {COMPANY_INFO.founderName}</p>
                <p>{COMPANY_INFO.registeredOffice}</p>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-3">
              <h2 className="font-heading text-[28px] sm:text-[32px] font-medium text-[#0b2545]">
                Profile &amp; Summary
              </h2>
              <div className="border-t border-[#cbd5e1] py-3 text-[16px] text-[#222]">
                Motivated Computer Science student (B.Tech CSE, 9.27 CGPA) seeking Software / Full Stack Development roles
              </div>
              <div className="border-t border-[#cbd5e1] py-3 text-[16px] text-[#222]">
                Skilled in MERN stack (MongoDB, Express.js, React.js, Node.js), Java, JavaScript (ES6+), SQL &amp; Tailwind CSS
              </div>
              <div className="border-t border-[#cbd5e1] py-3 text-[16px] text-[#222]">
                Hands-on experience building scalable web apps, RESTful APIs, dynamic CMS platforms &amp; Grok API AI systems
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-white">
        <Reveal className="abhi-container pb-12 flex flex-col gap-4">
          <h2 className="font-heading text-[28px] font-medium text-[#0b2545]">Education, Skills &amp; Certificates</h2>
          <p className="text-[17px] text-[#222] leading-relaxed max-w-4xl">
            Combining strong computer science fundamentals with practical full-stack engineering,
            database design, and cybersecurity awareness.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
            <div className="border border-[#cbd5e1] p-5 bg-[#f2f5f9] flex flex-col gap-3 abhi-card-lift">
              <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">Education</h3>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="border-t border-[#cbd5e1] pt-2.5 text-[14px]">
                  <p className="font-semibold text-[#0b2545]">{edu.degree}</p>
                  <p className="text-[#222]">{edu.institution}</p>
                  <p className="text-[#1b75bc] font-medium">
                    {edu.score} • {edu.period}
                  </p>
                </div>
              ))}
            </div>
            <div className="border border-[#cbd5e1] p-5 bg-white flex flex-col gap-3 abhi-card-lift">
              <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">Technical Skills</h3>
              {SKILLS_GROUPS.map((grp) => (
                <div key={grp.category} className="border-t border-[#cbd5e1] pt-2.5 text-[14px]">
                  <p className="font-semibold text-[#0b2545]">{grp.category}</p>
                  <p className="text-[#222]">{grp.items.join(' • ')}</p>
                </div>
              ))}
            </div>
            <div className="border border-[#cbd5e1] p-5 bg-[#f2f5f9] flex flex-col gap-3 abhi-card-lift">
              <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">Certificates</h3>
              {CERTIFICATES.map((cert) => (
                <div key={cert.title} className="border-t border-[#cbd5e1] pt-2.5 text-[14px]">
                  <p className="font-semibold text-[#0b2545]">{cert.title}</p>
                  <p className="text-[#1b75bc] font-medium">
                    {cert.issuer} | {cert.date}
                  </p>
                  <p className="text-[#222] mt-1">{cert.summary}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            {HOME_STATS.map((s, idx) => {
              const statIcons = [Users, UserCheck, MapPin, Warehouse];
              return (
                <div key={s.label} className="border border-[#cbd5e1] p-4 flex items-center gap-3.5 abhi-card-lift">
                  <CardIcon icon={statIcons[idx % statIcons.length]} />
                  <div>
                    <p className="font-heading text-[20px] font-medium text-[#0b2545]">
                      <AnimatedCounter value={s.value} />
                    </p>
                    <p className="text-[15px] text-[#222]">{s.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="bg-[#f2f5f9]">
        <Reveal className="abhi-container py-12">
          <h2 className="font-heading text-[24px] font-medium text-[#0b2545] mb-6">
            Explore more about Abhi
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Our Mission & Vision', to: '/our-mission', icon: Target },
              { title: 'Our Values', to: '/our-values', icon: Award },
              { title: 'Why Choose Us', to: '/why-choose-us', icon: Sliders },
              { title: 'Our Approach', to: '/our-approach', icon: Compass },
              { title: 'Leadership Team', to: '/about/leadership', icon: Users },
              { title: 'Pan-India Network', to: '/about/network', icon: Map },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="bg-white border border-[#cbd5e1] hover:border-[#1b75bc] p-5 font-heading text-[17px] text-[#0b2545] transition-colors flex items-center gap-3 abhi-card-lift"
              >
                <CardIcon icon={item.icon} />
                <span>{item.title} →</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function MissionPage() {
  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Our Mission' }]}
        title="Our Mission & Vision"
        subtitle="Building trusted, technology-led operational partnerships across India."
        imageKey="missionHeroImageUrl"
        icon={Target}
      />
      <section className="bg-white">
        <div className="abhi-container py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-[#cbd5e1] p-8 flex flex-col gap-3 abhi-card-lift">
            <div className="flex items-center gap-3">
              <CardIcon icon={Target} />
              <span className="text-[13px] font-medium uppercase tracking-wider text-[#1b75bc]">
                Our Mission
              </span>
            </div>
            <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
              Engineering scalable web &amp; AI solutions
            </h2>
            <p className="text-[16px] text-[#222] leading-relaxed">
              To build clean, reliable, and high-performing MERN stack applications, RESTful APIs,
              and AI-integrated systems—helping startups, teams, and businesses turn ideas into
              production software.
            </p>
          </div>
          <div className="border border-[#cbd5e1] p-8 flex flex-col gap-3 bg-[#f2f5f9] abhi-card-lift">
            <div className="flex items-center gap-3">
              <CardIcon icon={Eye} />
              <span className="text-[13px] font-medium uppercase tracking-wider text-[#f7941d]">
                Our Vision
              </span>
            </div>
            <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
              Continuous growth in full-stack &amp; AI engineering
            </h2>
            <p className="text-[16px] text-[#222] leading-relaxed">
              To combine strong computer science fundamentals, modern JavaScript &amp; Java skills,
              and cybersecurity best practices to deliver impactful software products.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f2f5f9] border-t border-[#cbd5e1]">
        <Reveal className="abhi-container py-12 flex flex-col gap-6">
          <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
            Strategic Pillars Driving DevMagnets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Full Stack MERN Craftsmanship',
                desc: 'End-to-end engineering across MongoDB, Express.js, React.js, Node.js, and Tailwind CSS with clean modular code.',
              },
              {
                title: 'AI & Real-Time Context Systems',
                desc: 'Integrating Grok API and memory-based context handling into responsive web apps for intelligent user interactions.',
              },
              {
                title: 'Database-Driven Dynamic CMS',
                desc: 'Empowering platforms to update skills, projects, media, and themes live from MongoDB without code changes.',
              },
            ].map((pillar) => (
              <div key={pillar.title} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-2 abhi-card-lift">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">{pillar.title}</h3>
                <p className="text-[14px] text-[#222] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function ValuesPage() {
  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Our Values' }]}
        title="Our Core Values"
        subtitle="The principles that guide every field visit, call, audit, and delivery."
        imageKey="valuesHeroImageUrl"
        icon={Award}
      />
      <section className="bg-white">
        <Reveal className="abhi-container py-12">
          <div className="divide-y divide-[#cbd5e1] border-t border-b border-[#cbd5e1]">
            {CORE_VALUES.map((val, idx) => (
              <div key={val.title} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-4 flex items-center gap-3">
                  <span className="font-heading text-[18px] text-[#f7941d] font-medium">
                    0{idx + 1}
                  </span>
                  <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                    {val.title}
                  </h2>
                </div>
                <p className="md:col-span-8 text-[16px] text-[#222] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-[#f2f5f9] border-t border-[#cbd5e1]">
        <Reveal className="abhi-container py-12 flex flex-col gap-6">
          <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
            How Our Values Operate in Practice
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Clean Code & Modularity',
                desc: 'Writing readable React components, Express controllers, and Mongoose schemas built for long-term maintainability.',
              },
              {
                title: 'Cyber Security Awareness',
                desc: 'Applying Samatrix Cyber Security principles: rate limiting, input sanitization, and stateless token verification.',
              },
              {
                title: 'Continuous Engineering Growth',
                desc: '9.27 CGPA in B.Tech CSE while shipping real-world MERN, AI Chat, and CMS platforms on GitHub & Vercel.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-2 abhi-card-lift">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">{item.title}</h3>
                <p className="text-[14px] text-[#222] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function WhyChooseUsPage() {
  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Why Choose Us' }]}
        title="Why Choose Us"
        subtitle="Our strengths across people, process, technology, and national reach."
        imageKey="whyChooseUsHeroImageUrl"
        icon={Sliders}
      />
      <section className="bg-white">
        <div className="abhi-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const icons = [Sliders, Award, TrendingDown, Cpu, Maximize2];
            return (
              <div key={item.title} className="border border-[#cbd5e1] p-6 flex flex-col gap-3 abhi-card-lift">
                <div className="flex items-center gap-3">
                  <CardIcon icon={icons[idx % icons.length]} />
                  <h2 className="font-heading text-[20px] font-medium text-[#0b2545] leading-snug">{item.title}</h2>
                </div>
                <p className="text-[15px] text-[#222] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#f2f5f9] border-t border-[#cbd5e1]">
        <Reveal className="abhi-container py-12 flex flex-col gap-6">
          <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
            Service Level Commitments &amp; Operational Readiness
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                metric: '7–14 Days',
                title: 'Rapid Process Go-Live',
                desc: 'Fast-track SOP mapping, agent/field training, and portal configuration for new enterprise mandates.',
              },
              {
                metric: '2-Tier QC',
                title: 'Maker-Checker Validation',
                desc: 'Every field verification, RCU audit, and data entry batch passes dual quality checks before client submission.',
              },
              {
                metric: 'Single SLA',
                title: 'Unified Multi-Service Governance',
                desc: 'Combine BPO, field verification, payroll, and 3PL warehousing under one dedicated account leadership team.',
              },
            ].map((card) => (
              <div key={card.title} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-2 abhi-card-lift">
                <span className="font-heading text-[22px] font-medium text-[#1b75bc]">{card.metric}</span>
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">{card.title}</h3>
                <p className="text-[14px] text-[#222] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function ApproachPage() {
  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Our Approach' }]}
        title="Our Approach"
        subtitle="A structured four-stage working process from consultation to continuous optimization."
        imageKey="approachHeroImageUrl"
        icon={Compass}
      />
      <section className="bg-white">
        <div className="abhi-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {APPROACH_STEPS.map((s, idx) => {
            const stepIcons = [MessageSquare, Compass, Settings, TrendingUp];
            return (
              <div key={s.step} className="border border-[#cbd5e1] p-6 flex flex-col gap-3 abhi-card-lift">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-[28px] font-medium text-[#f7941d]">{s.step}</span>
                  <CardIcon icon={stepIcons[idx % stepIcons.length]} />
                </div>
                <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">{s.title}</h2>
                <p className="text-[15px] text-[#222] leading-relaxed">{s.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#f2f5f9] border-t border-[#cbd5e1]">
        <Reveal className="abhi-container py-12 flex flex-col gap-6">
          <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
            Stage-by-Stage Deliverables &amp; Governance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                phase: 'Phase 01–02: Discovery & Blueprint',
                items: [
                  'Volume & pin-code feasibility mapping across target regions',
                  'Custom SOP documentation, TAT matrix, and escalation tree',
                  'API / Portal / CRM integration and UAT sign-off',
                ],
              },
              {
                phase: 'Phase 03–04: Rollout & Continuous Optimization',
                items: [
                  'Certified workforce onboarding and mock-audit calibration',
                  'Live daily MIS, GPS-locked evidence tracking, and QA sampling',
                  'Weekly operational reviews and Monthly QBR performance decks',
                ],
              },
            ].map((block) => (
              <div key={block.phase} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-3 abhi-card-lift">
                <h3 className="font-heading text-[19px] font-medium text-[#0b2545]">{block.phase}</h3>
                <ul className="flex flex-col gap-2 text-[14px] text-[#222]">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#f7941d] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function LeadershipPage() {
  const { settings, isAdmin } = useSite();
  const hiddenLeadership = new Set(settings.customContent?.hiddenBuiltins?.leadership || []);
  const allLeadership = [
    ...LEADERSHIP.filter((p) => !hiddenLeadership.has(p.name)),
    ...(settings.customContent?.leadership || []),
  ];

  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Leadership' }]}
        title="Leadership Team"
        subtitle="Experienced leadership driving Abhi’s operations, finance, people, and technology."
        imageKey="leadershipHeroImageUrl"
        icon={Users}
      />
      <section className="bg-white">
        <div className="abhi-container py-12 flex flex-col gap-6">
          {isAdmin && (
            <div className="flex justify-end">
              <Link
                to="/admin/manage?tab=cards&section=leadership"
                className="inline-flex items-center gap-1.5 bg-[#f7941d] text-[#0b2545] text-[13px] font-medium px-4 py-2 rounded-[4px]"
              >
                + Add / Manage Leadership
              </Link>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allLeadership.map((person) => {
              const photoUrl = person.imageUrl || settings.images.leadershipImages?.[person.name];
              return (
                <div key={person.id || person.name} className="border border-[#cbd5e1] p-4 sm:p-6 flex flex-col gap-3 abhi-card-lift">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 items-center">
                    <div
                      className={`w-full h-28 sm:h-36 border border-[#cbd5e1] flex items-center justify-center overflow-hidden ${photoUrl ? 'bg-white p-2' : 'bg-[#c9d8ea]'
                        }`}
                    >
                      {photoUrl ? (
                        <img
                          src={photoUrl}
                          alt={person.name}
                          className="max-w-full max-h-full w-auto h-auto object-contain"
                        />
                      ) : (
                        <UserCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-[#0b2545]/35" />
                      )}
                    </div>
                    <div className="flex flex-col items-start gap-1.5 sm:gap-2 min-w-0">
                      <h2 className="font-heading text-[17px] sm:text-[20px] font-medium text-[#0b2545] leading-snug">
                        {person.name}
                      </h2>
                      <p className="text-[12px] sm:text-[13px] text-[#1b75bc] font-medium leading-snug">
                        {person.role}
                      </p>
                      {isAdmin && (
                        <Link
                          to="/admin/manage?tab=cards&section=leadership"
                          className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-0.5 rounded-[4px]"
                        >
                          <Pencil className="w-3 h-3" /> Edit
                        </Link>
                      )}
                    </div>
                  </div>
                  <p className="text-[15px] text-[#222] leading-relaxed">{person.focus}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export function NetworkPage() {
  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Tech Stack & Reach' }]}
        title="Tech Stack & Engineering Reach"
        subtitle="Full-stack MERN, Java, SQL, AI integrations, and cloud-ready deployment from Noida, Sec-49."
        imageKey="networkHeroImageUrl"
        icon={Map}
      />
      <section className="bg-[#0b2545] text-white">
        <div className="abhi-container py-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {NETWORK_STATS.map((stat, idx) => {
            const netIcons = [Map, Building2, Headphones];
            return (
              <div key={stat.label} className="bg-white border border-[#cbd5e1] p-5 flex items-center gap-3.5 abhi-card-lift">
                <CardIcon icon={netIcons[idx % netIcons.length]} />
                <div>
                  <p className="font-heading text-[24px] font-medium text-[#0b2545]">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="text-[15px] text-[#222]">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="bg-white">
        <div className="abhi-container py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-[#cbd5e1] p-6 abhi-card-lift">
            <div className="flex items-center gap-3 mb-3">
              <CardIcon icon={Building2} />
              <h2 className="font-heading text-[22px] font-medium text-[#0b2545]">
                Base &amp; Developer Profiles
              </h2>
            </div>
            <p className="text-[15px] text-[#222] mb-2">
              <strong>Location:</strong> {COMPANY_INFO.registeredOffice}
            </p>
            <p className="text-[15px] text-[#222] mb-2">
              <strong>Email:</strong> {COMPANY_INFO.email} • <strong>Phone:</strong> {COMPANY_INFO.phones[0]}
            </p>
            <p className="text-[15px] text-[#222]">
              <strong>Links:</strong>{' '}
              {/* <a href={COMPANY_INFO.website} target="_blank" rel="noreferrer" className="text-[#1b75bc] underline">
                singhabhishek.engineer@gmail.com
              </a>{' '} */}
              •{' '}
              <a href={COMPANY_INFO.github} target="_blank" rel="noreferrer" className="text-[#1b75bc] underline">
                github.com/cseabhisheks
              </a>{' '}
              •{' '}
              <a href={COMPANY_INFO.linkedin} target="_blank" rel="noreferrer" className="text-[#1b75bc] underline">
                linkedin.com/in/cseabhisheks
              </a>
            </p>
          </div>
          <div className="border border-[#cbd5e1] p-6 bg-[#f2f5f9] abhi-card-lift">
            <div className="flex items-center gap-3 mb-3">
              <CardIcon icon={Globe} />
              <h2 className="font-heading text-[22px] font-medium text-[#0b2545]">
                Core Technical Capabilities
              </h2>
            </div>
            <ul className="text-[15px] text-[#222] flex flex-col gap-2">
              <li>• Programming: Java, JavaScript (ES6+)</li>
              <li>• Frontend: HTML5, CSS3, React.js, Tailwind CSS</li>
              <li>• Backend &amp; DB: Node.js, Express.js, MongoDB, SQL</li>
              <li>• Tools &amp; AI: Git, GitHub, VS Code, Grok API</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
