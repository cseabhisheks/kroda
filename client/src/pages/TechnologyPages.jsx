import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  MapPin,
  Lock,
  WifiOff,
  RefreshCw,
  CheckCircle2,
  Pencil,
  Smartphone,
  Globe,
  Headphones,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import CardIcon from '../components/CardIcon';
import { useSite } from '../context/SiteContext';
import { BUILTIN_TECHNOLOGIES } from '../data/abhiData';

const WORKFLOW_STEPS = [
  'Requirement & Schema Modeling',
  'MongoDB / SQL Data Layer Setup',
  'Express.js RESTful API Routes',
  'Payload Sanitization & Rate Limiting',
  'Grok API / AI Context Integration',
  'React.js Component Architecture',
  'Tailwind CSS Responsive Styling',
  'Admin CMS & Live State Sync',
  'End-to-End Testing & Vite Build',
  'GitHub Push & Vercel Deployment',
];

const ANTI_FRAUD_FEATURES = [
  { icon: MapPin, title: 'Stateless HMAC Auth', desc: 'Cryptographically signed admin tokens verified across serverless instances.' },
  { icon: Lock, title: 'NoSQL & Prototype Guards', desc: 'Recursive sanitization strips $-prefixed operators and prototype-pollution keys.' },
  { icon: ShieldAlert, title: 'IP Rate Limiting', desc: 'Protects login and public enquiry endpoints from brute-force and spam floods.' },
  { icon: WifiOff, title: 'Sandboxed Media Serving', desc: 'Raster-only image uploads stored in MongoDB with strict CSP and nosniff headers.' },
  { icon: RefreshCw, title: 'Real-Time CMS Sync', desc: 'Instant database-driven updates for projects, skills, images, and themes without redeploying.' },
];

export function TechnologyPage() {
  const { settings, isAdmin } = useSite();
  const techHeroImage = settings.images.technologyHeroImageUrl;
  const techImage = settings.images.technologyImageUrl;
  const hiddenTechs = new Set(settings.customContent?.hiddenBuiltins?.technologies || []);
  const visibleBuiltinTechs = BUILTIN_TECHNOLOGIES.filter((t) => !hiddenTechs.has(t.id));
  const customTechs = settings.customContent?.technologies || [];
  const techIcons = {
    'android-verification': Smartphone,
    'client-portals': Globe,
    'contact-centre-crm': Headphones,
  };

  return (
    <div>
      {/* Hero Section with Technology Background Image */}
      <section className="bg-[var(--abhi-navy)] text-white relative overflow-hidden">
        {techHeroImage && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(11,37,69,0.78), rgba(11,37,69,0.88)), url(${techHeroImage})`,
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
              <span className="text-white">Technology &amp; Platforms</span>
            </nav>
            <h1 className="font-heading text-[30px] sm:text-[48px] font-medium leading-tight">
              Technology &amp; Platforms
            </h1>
            <p className="text-[15px] sm:text-[17px] text-slate-200 max-w-2xl leading-relaxed">
              Full Stack MERN architecture (MongoDB, Express.js, React.js, Node.js), Grok API AI
              integrations, SQL databases, and database-driven CMS platforms engineered by Abhishek
              Kumar Singh.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/technology/verification-platform"
                className="bg-[var(--abhi-orange)] hover:opacity-90 text-[#0b2545] font-medium text-[14px] px-5 py-3 rounded-[4px]"
              >
                Explore Architecture Workflow →
              </Link>
              <Link
                to="/request-a-quote"
                className="border border-white/40 hover:border-white hover:bg-white/10 text-white text-[14px] font-medium px-5 py-3 rounded-[4px]"
              >
                Start a Technical Build
              </Link>
              {isAdmin && (
                <Link
                  to="/admin/manage?tab=images&section=industries-tech"
                  className="inline-flex items-center gap-1.5 bg-white text-[#0b2545] text-[13px] font-medium px-3.5 py-2.5 rounded-[4px]"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit Hero Image
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#0d1c30]/70 border border-white/20 h-56 sm:h-72 relative overflow-hidden flex items-center justify-center">
              {techHeroImage ? (
                <img
                  src={techHeroImage}
                  alt="Technology & Platforms"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-300 px-4 text-center">
                  <Smartphone className="w-10 h-10 text-[#f7941d]" />
                  <span className="text-[13px]">
                    Upload a Technology Hero Image in Admin &rarr; Images &amp; Hero Slides
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white">
        <Reveal className="abhi-container pt-12 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 bg-[#c9d8ea] border border-[#cbd5e1] h-64 relative overflow-hidden flex items-end p-3">
            {techImage && (
              <img src={techImage} alt="Abhi Verification App & Technology" className="absolute inset-0 w-full h-full object-cover" />
            )}
            <div className="relative z-10 flex items-center justify-between w-full">
              <span className="text-[12px] font-medium bg-white/90 text-[#0b2545] px-2.5 py-1">
                MERN Stack &amp; Grok AI
              </span>
              {isAdmin && (
                <Link
                  to="/admin/manage?tab=images&section=industries-tech"
                  className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-1 rounded-[4px]"
                >
                  <Pencil className="w-3 h-3" /> Edit Image
                </Link>
              )}
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h2 className="font-heading text-[28px] font-medium text-[#0b2545]">
              Engineered for Scalability &amp; Real-Time Control
            </h2>
            <p className="text-[16px] text-[#222] leading-relaxed">
              Every DevMagnets build combines React.js + Tailwind CSS frontends, Node.js + Express.js
              RESTful APIs, MongoDB &amp; SQL data modeling, and Grok API AI context handling with
              live database-driven CMS updates.
            </p>
          </div>
        </Reveal>
        <Reveal direction="right" className="abhi-container pb-12 pt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleBuiltinTechs.map((tech) => {
            const IconComp = techIcons[tech.id] || Globe;
            const imgUrl = settings.images.technologyImages?.[tech.id];
            return (
              <div key={tech.id} className="border border-[#cbd5e1] flex flex-col overflow-hidden abhi-card-lift bg-white">
                <div
                  className={`w-full h-48 sm:h-56 border-b border-[#cbd5e1] relative flex items-center justify-center overflow-hidden ${
                    imgUrl ? 'bg-white p-2' : 'bg-[#c9d8ea]'
                  }`}
                >
                  {imgUrl ? (
                    <img
                      src={imgUrl}
                      alt={tech.title}
                      className="max-w-full max-h-full w-auto h-auto object-contain"
                    />
                  ) : (
                    <IconComp className="w-12 h-12 text-[#0b2545]/40" />
                  )}
                  {isAdmin && (
                    <Link
                      to="/admin/manage?tab=cards&section=technology"
                      className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-0.5 rounded-[4px]"
                    >
                      <Pencil className="w-3 h-3" /> Edit
                    </Link>
                  )}
                </div>
                <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1">
                  <h2 className="font-heading text-[20px] font-medium text-[#0b2545] leading-snug">
                    {tech.title}
                  </h2>
                  <p className="text-[15px] text-[#222] leading-relaxed">{tech.description}</p>
                  <Link
                    to={tech.linkTo}
                    className="text-[#1b75bc] font-medium text-[15px] hover:underline mt-auto"
                  >
                    {tech.linkLabel} →
                  </Link>
                </div>
              </div>
            );
          })}
          {customTechs.map((tech) => {
            const imgUrl = tech.imageUrl;
            return (
              <div key={tech.id || tech.title} className="border border-[#cbd5e1] flex flex-col overflow-hidden abhi-card-lift bg-white">
                <div
                  className={`w-full h-48 sm:h-56 border-b border-[#cbd5e1] relative flex items-center justify-center overflow-hidden ${
                    imgUrl ? 'bg-white p-2' : 'bg-[#c9d8ea]'
                  }`}
                >
                  {imgUrl ? (
                    <img
                      src={imgUrl}
                      alt={tech.title}
                      className="max-w-full max-h-full w-auto h-auto object-contain"
                    />
                  ) : (
                    <Globe className="w-12 h-12 text-[#0b2545]/40" />
                  )}
                  {isAdmin && (
                    <Link
                      to="/admin/manage?tab=cards&section=technology"
                      className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-0.5 rounded-[4px]"
                    >
                      <Pencil className="w-3 h-3" /> Edit
                    </Link>
                  )}
                </div>
                <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1">
                  <h2 className="font-heading text-[20px] font-medium text-[#0b2545] leading-snug">
                    {tech.title}
                  </h2>
                  <p className="text-[15px] text-[#222] leading-relaxed">{tech.description}</p>
                  {tech.linkTo && (
                    <Link
                      to={tech.linkTo}
                      className="text-[#1b75bc] font-medium text-[15px] hover:underline mt-auto"
                    >
                      {tech.linkLabel || 'Learn more'} →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </Reveal>
        {isAdmin && (
          <div className="abhi-container pb-10">
            <Link
              to="/admin/manage?tab=cards&section=technology"
              className="inline-flex items-center gap-1.5 bg-[#f7941d] text-[#0b2545] text-[13px] font-medium px-4 py-2 rounded-[4px]"
            >
              + Add Technology Card
            </Link>
          </div>
        )}
      </section>

      <section className="bg-[#f2f5f9] border-t border-[#cbd5e1]">
        <Reveal className="abhi-container py-12 flex flex-col gap-8">
          <div className="max-w-3xl">
            <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
              Enterprise Security, API Integrations &amp; Data Governance
            </h2>
            <p className="text-[15px] text-[#64748b] mt-1">
              Designed for regulated BFSI, telecom, and enterprise environments with end-to-end auditability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Lock,
                title: 'Encrypted Transit & Storage',
                desc: 'All customer KYC records, visit photographs, and voice logs are transmitted over TLS and stored with strict role-based access control.',
              },
              {
                icon: RefreshCw,
                title: 'LOS, LMS & ERP API Sync',
                desc: 'Seamless REST API, webhook, and SFTP integrations allow real-time case push and automated report pull directly into your core systems.',
              },
              {
                icon: ShieldAlert,
                title: 'Maker-Checker Audit Trails',
                desc: 'Every edit, revisit, and quality-check approval is timestamped with user identity logs for complete regulatory readiness.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-3 abhi-card-lift">
                <Icon className="w-6 h-6 text-[#1b75bc]" />
                <h3 className="font-heading text-[19px] font-medium text-[#0b2545]">{title}</h3>
                <p className="text-[14px] text-[#222] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function VerificationPlatformPage() {
  return (
    <div>
      <PageBanner
        breadcrumbs={[
          { label: 'Technology', to: '/technology' },
          { label: 'MERN & AI Architecture' },
        ]}
        title="Full Stack MERN & AI Architecture"
        subtitle="From MongoDB schema design and Express REST APIs to Grok AI integration and React + Tailwind UI."
      />
      <section className="bg-white">
        <Reveal className="abhi-container py-12">
          <h2 className="font-heading text-[28px] font-medium text-[#0b2545] mb-6">
            10-Step Engineering Workflow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WORKFLOW_STEPS.map((step, i) => (
              <div key={step} className="border border-[#cbd5e1] p-4 bg-[#f2f5f9] flex flex-col gap-2">
                <span className="font-heading text-[14px] font-semibold text-[#1b75bc]">
                  STEP {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-[15px] font-medium text-[#0b2545]">{step}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-[#f2f5f9]">
        <Reveal direction="right" className="abhi-container py-12">
          <h2 className="font-heading text-[28px] font-medium text-[#0b2545] mb-6">
            Built-in Security &amp; Architecture Controls
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ANTI_FRAUD_FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-2">
                <Icon className="w-6 h-6 text-[#f7941d]" />
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">{title}</h3>
                <p className="text-[15px] text-[#222] leading-relaxed">{desc}</p>
              </div>
            ))}
            <div className="bg-[#0b2545] text-white p-6 flex flex-col justify-between">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#f7941d] shrink-0 mt-0.5" />
                <p className="text-[15px]">
                  Every DevMagnets application is built with clean RESTful APIs, responsive UI, and production security headers.
                </p>
              </div>
              <Link
                to="/request-a-quote"
                className="mt-4 inline-block bg-[#f7941d] text-[#0b2545] font-medium text-[14px] px-4 py-2.5 rounded-[4px] text-center"
              >
                Start a Technical Discussion
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
