import { Link } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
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
      <PageBanner
        breadcrumbs={[{ label: 'Industries We Serve' }]}
        title="Industries We Serve"
        subtitle="Domain-aligned outsourcing, verification, and logistics for core enterprise sectors."
      />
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
                    {(ind.relevantDivisions || []).map((divName) => {
                      const match = SERVICE_DIVISIONS.find((d) => d.title === divName);
                      return (
                        <Link
                          key={divName}
                          to={match ? `/services/${match.slug}` : '/our-services'}
                          className="text-[13px] bg-white border border-[#cbd5e1] hover:border-[#1b75bc] text-[#0b2545] px-3 py-1.5"
                        >
                          {divName} →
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
    </div>
  );
}
