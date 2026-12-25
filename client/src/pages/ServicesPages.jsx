import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Pencil,
  Layers,
  MessageSquare,
  Compass,
  Settings,
  TrendingUp,
} from 'lucide-react';
import HeroBannerWithImage from '../components/HeroBannerWithImage';
import Reveal from '../components/Reveal';
import CardIcon from '../components/CardIcon';
import { SERVICE_DIVISIONS, APPROACH_STEPS } from '../data/krodaData';
import { useSite } from '../context/SiteContext';

export function AllServicesPage() {
  const { settings, isAdmin } = useSite();

  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[{ label: 'Our Services' }]}
        title="Our Services"
        subtitle="Eight specialized outsourcing, verification, logistics, HR, data, IT, and financial divisions."
        imageKey="servicesHeroImageUrl"
        icon={Layers}
      />
      <section className="bg-white">
        <div className="kroda-container py-12 flex flex-col gap-8">
          {SERVICE_DIVISIONS.map((div) => {
            const imgUrl = settings.images.divisionImages?.[div.slug];
            return (
              <Reveal key={div.slug} className="border border-[#cbd5e1] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 kroda-card-lift">
                <div className="lg:col-span-5 flex flex-col gap-3">
                  <div className="bg-[#c9d8ea] border border-[#cbd5e1] h-44 relative overflow-hidden flex items-end p-3">
                    {imgUrl && (
                      <img src={imgUrl} alt={div.title} className="absolute inset-0 w-full h-full object-cover" />
                    )}
                    <div className="relative z-10 flex items-center justify-between w-full">
                      <span className="text-[12px] font-medium bg-white/90 text-[#1b75bc] px-2.5 py-0.5 uppercase tracking-wider">
                        {div.code}
                      </span>
                      {isAdmin && (
                        <Link
                          to="/admin?tab=images"
                          className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-1 rounded-[4px]"
                        >
                          <Pencil className="w-3 h-3" /> Edit Image
                        </Link>
                      )}
                    </div>
                  </div>
                  <h2 className="font-heading text-[24px] font-medium text-[#0b2545]">
                    {div.title}
                  </h2>
                  <p className="text-[15px] text-[#222] leading-relaxed">{div.summary}</p>
                  <div className="pt-2">
                    <Link
                      to={`/services/${div.slug}`}
                      className="inline-flex items-center gap-2 bg-[#1b75bc] hover:bg-[#145d96] text-white text-[14px] px-5 py-2.5 rounded-[4px]"
                    >
                      Explore {div.title} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
                  {div.subServices.map((sub) => (
                    <Link
                      key={sub.slug}
                      to={`/services/${div.slug}/${sub.slug}`}
                      className="border border-[#cbd5e1] hover:border-[#1b75bc] p-3.5 bg-[#f2f5f9] hover:bg-white transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="text-[15px] font-medium text-[#0b2545]">{sub.title}</span>
                      <ArrowRight className="w-4 h-4 text-[#1b75bc] shrink-0" />
                    </Link>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-[#f2f5f9] border-t border-[#cbd5e1]">
        <Reveal className="kroda-container py-12 flex flex-col gap-6">
          <div className="max-w-3xl">
            <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
              Integrated Multi-Division Execution
            </h2>
            <p className="text-[15px] text-[#64748b] mt-1">
              Many enterprise clients combine multiple Kroda divisions under a single SLA—for example, pairing Tele-Verification with Field Investigation, Document Management, and EMI Collection.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {APPROACH_STEPS.map((step) => (
              <div key={step.step} className="bg-white border border-[#cbd5e1] p-5 flex flex-col gap-2 kroda-card-lift">
                <span className="font-heading text-[22px] font-medium text-[#f7941d]">{step.step}</span>
                <h3 className="font-heading text-[17px] font-medium text-[#0b2545]">{step.title}</h3>
                <p className="text-[13px] text-[#222] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="bg-[#0b2545] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-[22px] font-medium">
                Ready to bundle services for your operations?
              </h3>
              <p className="text-[14px] text-slate-200 mt-1">
                Tell us your required divisions, target geography, and monthly volumes.
              </p>
            </div>
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 bg-[#f7941d] hover:opacity-95 text-[#0b2545] font-medium text-[14px] px-5 py-3 rounded-[4px] shrink-0"
            >
              Request a Custom Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function ServiceDivisionPage() {
  const { divisionSlug } = useParams();
  const { settings, isAdmin } = useSite();
  const division = SERVICE_DIVISIONS.find((d) => d.slug === divisionSlug);

  if (!division) {
    return (
      <div className="kroda-container py-16">
        <h1 className="font-heading text-[28px] text-[#0b2545]">Service division not found</h1>
        <Link to="/our-services" className="text-[#1b75bc] underline mt-4 inline-block">
          Back to Our Services
        </Link>
      </div>
    );
  }

  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[
          { label: 'Our Services', to: '/our-services' },
          { label: division.title },
        ]}
        title={division.title}
        subtitle={`${division.code} — ${division.summary}`}
        imageUrl={settings.images.divisionHeroImages?.[division.slug]}
        editTo="/admin/manage?tab=images&section=divisions"
        icon={Layers}
      />

      {/* Overview */}
      <section className="bg-white">
        <div className="kroda-container py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 bg-[#c9d8ea] border border-[#cbd5e1] h-64 relative overflow-hidden flex items-end p-3">
            {settings.images.divisionImages?.[division.slug] && (
              <img
                src={settings.images.divisionImages[division.slug]}
                alt={division.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="relative z-10 flex items-center justify-between w-full">
              <span className="text-[12px] font-medium bg-white/90 text-[#0b2545] px-2.5 py-1">
                {division.photoLabel}
              </span>
              {isAdmin && (
                <Link
                  to="/admin?tab=images"
                  className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-1 rounded-[4px]"
                >
                  <Pencil className="w-3 h-3" /> Edit Image
                </Link>
              )}
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h2 className="font-heading text-[28px] font-medium text-[#0b2545]">Overview</h2>
            <p className="text-[17px] text-[#222] leading-relaxed">{division.overview}</p>
          </div>
          <div className="lg:col-span-4 bg-[#f2f5f9] border border-[#cbd5e1] p-6 flex flex-col gap-3">
            <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">
              Key Capabilities
            </h3>
            {division.highlights.map((h) => (
              <div key={h} className="flex items-start gap-2 text-[14px] text-[#222]">
                <CheckCircle2 className="w-4 h-4 text-[#1b75bc] shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid (matching Figma 1:819) */}
      <section className="bg-white">
        <div className="kroda-container py-10 flex flex-col gap-5">
          <h2 className="font-heading text-[28px] sm:text-[32px] font-medium text-[#0b2545]">
            Services under {division.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {division.subServices.map((sub) => (
              <Link
                key={sub.slug}
                to={`/services/${division.slug}/${sub.slug}`}
                className="bg-white border border-[#cbd5e1] hover:border-[#1b75bc] p-5 flex flex-col gap-3 transition-colors kroda-card-lift"
              >
                <div className="flex items-center gap-3">
                  <CardIcon
                    icon={Layers}
                    imageUrl={settings.images.divisionImages?.[division.slug]}
                    alt={sub.title}
                  />
                  <h3 className="font-heading text-[20px] font-medium text-[#0b2545]">
                    {sub.title}
                  </h3>
                </div>
                <p className="text-[15px] text-[#222] leading-relaxed">{sub.summary}</p>
                <ul className="text-[14px] text-[#64748b] mt-1 flex flex-col gap-1">
                  {sub.deliverables.map((del) => (
                    <li key={del}>• {del}</li>
                  ))}
                </ul>
                <span className="text-[14px] text-[#1b75bc] font-medium mt-auto pt-2">
                  View service details →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How we engage (matching Figma 1:852) */}
      <section className="bg-[#f2f5f9]">
        <div className="kroda-container py-12 flex flex-col gap-5">
          <h2 className="font-heading text-[28px] font-medium text-[#0b2545]">How we engage</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {APPROACH_STEPS.map((s, idx) => {
              const stepIcons = [MessageSquare, Compass, Settings, TrendingUp];
              return (
                <div key={s.step} className="bg-white border border-[#cbd5e1] p-4 flex flex-col gap-2.5 kroda-card-lift">
                  <div className="flex items-center gap-3">
                    <CardIcon icon={stepIcons[idx % stepIcons.length]} />
                    <p className="text-[16px] font-medium text-[#0b2545] leading-snug">
                      {idx + 1}. {s.title}
                    </p>
                  </div>
                  <p className="text-[14px] text-[#222]">{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export function SubServiceDetailPage() {
  const { divisionSlug, subServiceSlug } = useParams();
  const { settings } = useSite();
  const division = SERVICE_DIVISIONS.find((d) => d.slug === divisionSlug);
  const subService = division?.subServices.find((s) => s.slug === subServiceSlug);

  if (!division || !subService) {
    return (
      <div className="kroda-container py-16">
        <h1 className="font-heading text-[28px] text-[#0b2545]">Service not found</h1>
        <Link to="/our-services" className="text-[#1b75bc] underline mt-4 inline-block">
          Back to Our Services
        </Link>
      </div>
    );
  }

  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[
          { label: 'Our Services', to: '/our-services' },
          { label: division.title, to: `/services/${division.slug}` },
          { label: subService.title },
        ]}
        title={subService.title}
        subtitle={subService.summary}
        imageUrl={settings.images.divisionHeroImages?.[division.slug]}
        editTo="/admin/manage?tab=images&section=divisions"
        icon={Layers}
      />

      <section className="bg-white">
        <div className="kroda-container py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <h2 className="font-heading text-[26px] font-medium text-[#0b2545] mb-3">
                What is included
              </h2>
              <p className="text-[16px] text-[#222] leading-relaxed mb-4">
                Delivered as part of Kroda Infotech’s <strong>{division.title}</strong> ({division.code})
                vertical, our {subService.title} service combines trained specialists, documented SOPs,
                and real-time client reporting.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {subService.deliverables.map((del) => (
                  <div key={del} className="border border-[#cbd5e1] p-4 bg-[#f2f5f9] flex items-start gap-2.5 kroda-card-lift">
                    <CheckCircle2 className="w-4 h-4 text-[#1b75bc] shrink-0 mt-0.5" />
                    <p className="text-[15px] font-medium text-[#0b2545]">{del}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#cbd5e1] pt-6">
              <h2 className="font-heading text-[24px] font-medium text-[#0b2545] mb-3">
                Operational Controls &amp; Quality
              </h2>
              <ul className="text-[15px] text-[#222] flex flex-col gap-2">
                {division.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1b75bc] shrink-0 mt-1" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Link
                to={`/request-a-quote?division=${encodeURIComponent(division.title)}&service=${encodeURIComponent(subService.title)}`}
                className="inline-block bg-[#1b75bc] hover:bg-[#145d96] text-white px-6 py-3.5 rounded-[4px] text-[15px]"
              >
                Request a Quote for {subService.title}
              </Link>
            </div>
          </div>

          {/* Side Menu of sibling services */}
          <aside className="lg:col-span-4">
            <div className="border border-[#cbd5e1] p-5 bg-[#f2f5f9]">
              <h3 className="font-heading text-[18px] font-medium text-[#0b2545] pb-3 border-b border-[#cbd5e1]">
                {division.title}
              </h3>
              <div className="flex flex-col divide-y divide-[#cbd5e1]">
                {division.subServices.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/services/${division.slug}/${item.slug}`}
                    className={`py-2.5 text-[15px] ${
                      item.slug === subService.slug
                        ? 'text-[#1b75bc] font-semibold'
                        : 'text-[#222] hover:text-[#1b75bc]'
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
