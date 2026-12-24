import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import { CLIENTS } from '../data/krodaData';

const CATEGORIES = ['All', 'Verification & Risk', 'Logistics & 3PL', 'Contact Centre & Logistics', 'Field Inspection'];

export default function ClientsPage() {
  const [filter, setFilter] = useState('All');

  const visibleClients =
    filter === 'All' ? CLIENTS : CLIENTS.filter((c) => c.category.includes(filter) || c.category === filter);

  return (
    <div>
      <PageBanner
        breadcrumbs={[{ label: 'Our Clients' }]}
        title="Clients & Partnerships"
        subtitle="Trusted by leading banks, NBFCs, fintechs, telecom providers, and enterprise partners."
      />
      <section className="bg-white">
        <div className="kroda-container py-12 flex flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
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

          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleClients.map((client) => (
              <div key={client.name} className="border border-[#cbd5e1] p-5 flex flex-col gap-2 kroda-card-lift">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                    {client.name}
                  </h2>
                  <span className="text-[12px] bg-[#f2f5f9] border border-[#cbd5e1] px-2.5 py-0.5 text-[#1b75bc]">
                    {client.category}
                  </span>
                </div>
                <p className="text-[15px] text-[#222] leading-relaxed">{client.work}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
