import { Link } from 'react-router-dom';
import { Pencil, CheckCircle2, ShieldCheck, Layers, ArrowRight } from 'lucide-react';
import HeroBannerWithImage from '../components/HeroBannerWithImage';
import Reveal from '../components/Reveal';
import AnimatedCounter from '../components/AnimatedCounter';
import { INDUSTRIES, SERVICE_DIVISIONS } from '../data/krodaData';
import { useSite } from '../context/SiteContext';

export default function IndustriesPage() {
  const { settings, isAdmin } = useSite();
  const hiddenIds = new Set(settings.customContent?.hiddenBuiltins?.industries || []);
  const allIndustries = [
    ...INDUSTRIES.filter((ind) => !hiddenIds.has(ind.id)),
    ...(settings.customContent?.industries || []),
  ];

  return (
    <div>
      <HeroBannerWithImage
        breadcrumbs={[{ label: 'Industries We Serve' }]}
        title="Industries We Serve"
        subtitle="Domain-aligned outsourcing, verification, and logistics for core enterprise sectors."
        imageKey="industriesHeroImageUrl"
        icon={Layers}
      />
      <section className="bg-[#f2f5f9] border-b border-[#cbd5e1]">
        <div className="kroda-container py-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: '8+', label: 'Core Enterprise Sectors' },
            { value: '29', label: 'Indian States Covered' },
            { value: '8,000+', label: 'Serviceable Pin Codes' },
            { value: '99.4%', label: 'SLA & Audit Accuracy' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-[#cbd5e1] p-4 kroda-card-lift">
              <p className="font-heading text-[24px] font-medium text-[#0b2545]">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white">
        <div className="kroda-container py-12 flex flex-col gap-6">
          {isAdmin && (
            <div className="flex justify-end">
              <Link
                to="/admin/manage?tab=cards&section=industries"
                className="inline-flex items-center gap-1.5 bg-[#f7941d] text-[#0b2545] text-[13px] font-medium px-4 py-2 rounded-[4px]"
              >
                + Add Industry Card
              </Link>
            </div>
          )}
          {allIndustries.map((ind, idx) => {
            const imgUrl = ind.imageUrl || settings.images.industryImages?.[ind.id];
            return (
              <Reveal
                key={ind.id}
                delay={idx * 40}
                className={`border border-[#cbd5e1] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center kroda-card-lift ${
                  idx % 2 === 1 ? 'bg-[#f2f5f9]' : 'bg-white'
                }`}
              >
                <div className="lg:col-span-4 bg-[#c9d8ea] border border-[#cbd5e1] h-48 relative overflow-hidden flex items-end p-3">
                  {imgUrl && (
                    <img
                      src={imgUrl}
                      alt={ind.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between w-full gap-2">
                    <span className="text-[12px] font-medium bg-white/90 text-[#0b2545] px-2.5 py-1">
                      {ind.title}
                    </span>
                    {isAdmin && (
                      <Link
                        to="/admin?tab=images"
                        className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-1 rounded-[4px]"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </Link>
                    )}
                  </div>
                </div>
                <div className="lg:col-span-8 flex flex-col gap-3">
                  <h2 className="font-heading text-[24px] font-medium text-[#0b2545]">{ind.title}</h2>
                  <p className="text-[15px] text-[#64748b]">{ind.summary}</p>
                  <p className="text-[16px] text-[#222] leading-relaxed">
                    <strong>Typical Needs:</strong> {ind.needs}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {(Array.isArray(settings.customContent?.industryServices?.[ind.id])
                      ? settings.customContent.industryServices[ind.id]
                      : (ind.relevantDivisions || []).map((divName) => ({
                          id: divName,
                          title: divName,
                          imageUrl: '',
                        }))
                    ).map((svc) => {
                      const match = SERVICE_DIVISIONS.find((d) => d.title === svc.title);
                      return (
                        <Link
                          key={svc.id || svc.title}
                          to={svc.linkTo || (match ? `/services/${match.slug}` : '/our-services')}
                          className="inline-flex items-center gap-2 text-[13px] bg-white border border-[#cbd5e1] hover:border-[#1b75bc] text-[#0b2545] px-3 py-1.5"
                        >
                          {svc.imageUrl && (
                            <img
                              src={svc.imageUrl}
                              alt={svc.title}
                              className="w-5 h-5 object-contain rounded-[2px] border border-[#cbd5e1] bg-white shrink-0"
                            />
                          )}
                          <span>{svc.title} →</span>
                        </Link>
                      );
                    })}
                  </div>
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
              Flexible Sector Engagement Models
            </h2>
            <p className="text-[15px] text-[#64748b] mt-1">
              Every industry operates on different volume cycles and compliance mandates. Choose an operating model tailored to your SLAs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Layers,
                title: 'Dedicated Seat & Pod Model',
                desc: 'Ring-fenced contact centre agents, team leads, and QA auditors trained exclusively on your CRM, scripts, and brand tone.',
                points: ['Fixed monthly seat pricing', 'Custom shift & language coverage', 'Daily shrinkage & QA dashboards'],
              },
              {
                icon: ShieldCheck,
                title: 'Per-Case / Transaction Model',
                desc: 'Pay-per-verification or per-visit pricing for FI, RCU, KYC validation, and document pickup across urban and rural pin codes.',
                points: ['Zero fixed overhead', '24–48 hr standard field TAT', 'GPS-locked photo & audit evidence'],
              },
              {
                icon: CheckCircle2,
                title: 'Managed 3PL & Field Fleet',
                desc: 'End-to-end warehousing, inventory reconciliation, procurement support, and last-mile delivery backed by hub SLA tracking.',
                points: ['Dedicated & shared warehouse bays', 'Real-time dispatch & POD capture', 'Pan-India hub scalability'],
              },
            ].map(({ icon: Icon, title, desc, points }) => (
              <div key={title} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-3 kroda-card-lift">
                <Icon className="w-6 h-6 text-[#1b75bc]" />
                <h3 className="font-heading text-[19px] font-medium text-[#0b2545]">{title}</h3>
                <p className="text-[14px] text-[#222] leading-relaxed">{desc}</p>
                <div className="border-t border-[#cbd5e1] pt-3 mt-auto flex flex-col gap-1.5">
                  {points.map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-[13px] text-[#0b2545]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#f7941d] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#0b2545] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
            <div>
              <h3 className="font-heading text-[22px] font-medium">
                Looking for an industry-specific SLA proposal?
              </h3>
              <p className="text-[14px] text-slate-200 mt-1">
                Share your target pin codes, monthly volume, and compliance checklist for a tailored rollout plan.
              </p>
            </div>
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 bg-[#f7941d] hover:opacity-95 text-[#0b2545] font-medium text-[14px] px-5 py-3 rounded-[4px] shrink-0"
            >
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
