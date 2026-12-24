import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { INDUSTRIES, SERVICE_DIVISIONS } from '../data/krodaData';

export default function IndustriesPage() {
  return (
    <div>
      <PageBanner
        breadcrumbs={[{ label: 'Industries We Serve' }]}
        title="Industries We Serve"
        subtitle="Domain-aligned outsourcing, verification, and logistics for six core sectors."
      />
      <section className="bg-white">
        <div className="kroda-container py-12 flex flex-col gap-6">
          {INDUSTRIES.map((ind, idx) => (
            <div
              key={ind.id}
              className={`border border-[#cbd5e1] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 ${
                idx % 2 === 1 ? 'bg-[#f2f5f9]' : 'bg-white'
              }`}
            >
              <div className="lg:col-span-5 flex flex-col gap-2">
                <h2 className="font-heading text-[24px] font-medium text-[#0b2545]">{ind.title}</h2>
                <p className="text-[15px] text-[#64748b]">{ind.summary}</p>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-3">
                <p className="text-[16px] text-[#222] leading-relaxed">
                  <strong>Typical Needs:</strong> {ind.needs}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {ind.relevantDivisions.map((divName) => {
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
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
