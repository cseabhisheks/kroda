import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Pencil } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import CardIcon from '../components/CardIcon';
import { CLIENTS } from '../data/krodaData';
import { useSite } from '../context/SiteContext';

const CATEGORIES = ['All', 'Verification & Risk', 'Logistics & 3PL', 'Contact Centre & Logistics', 'Field Inspection'];

export default function ClientsPage() {
  const { settings, isAdmin } = useSite();
  const [filter, setFilter] = useState('All');

  const hiddenClients = new Set(settings.customContent?.hiddenBuiltins?.clients || []);
  const allClients = [
    ...CLIENTS.filter((c) => !hiddenClients.has(c.name)),
    ...(settings.customContent?.clients || []),
  ];
  const dynamicCategories = Array.from(
    new Set([...CATEGORIES, ...allClients.map((c) => c.category).filter(Boolean)])
  );

  const visibleClients =
    filter === 'All'
      ? allClients
      : allClients.filter((c) => c.category.includes(filter) || c.category === filter);

  return (
    <div>
      <PageBanner
        breadcrumbs={[{ label: 'Our Clients' }]}
        title="Clients & Partnerships"
        subtitle="Trusted by leading banks, NBFCs, fintechs, telecom providers, and enterprise partners."
      />
      <section className="bg-white">
        <div className="kroda-container py-12 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {dynamicCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-[14px] rounded-[4px] border transition-colors cursor-pointer ${
                    filter === cat
                      ? 'bg-[#0b2545] text-white border-[#0b2545]'
                      : 'bg-white text-[#222] border-[#cbd5e1] hover:border-[#1b75bc]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {isAdmin && (
              <Link
                to="/admin/manage?tab=cards&section=clients"
                className="inline-flex items-center gap-1.5 bg-[#f7941d] text-[#0b2545] text-[13px] font-medium px-4 py-2 rounded-[4px]"
              >
                + Add Client Card
              </Link>
            )}
          </div>

          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleClients.map((client) => (
              <div key={client.id || client.name} className="border border-[#cbd5e1] p-5 flex flex-col gap-3 kroda-card-lift">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <CardIcon
                      icon={Building2}
                      imageUrl={client.imageUrl || settings.images.clientImages?.[client.name]}
                      alt={client.name}
                    />
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      {client.name}
                    </h2>
                  </div>
                  {isAdmin && (
                    <Link
                      to="/admin/manage?tab=images"
                      className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-0.5 rounded-[4px] shrink-0"
                    >
                      <Pencil className="w-3 h-3" /> Edit
                    </Link>
                  )}
                </div>
                <span className="text-[12px] bg-[#f2f5f9] border border-[#cbd5e1] px-2.5 py-0.5 text-[#1b75bc] w-fit">
                  {client.category}
                </span>
                <p className="text-[15px] text-[#222] leading-relaxed">{client.work}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
