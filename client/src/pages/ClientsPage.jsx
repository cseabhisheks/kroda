import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Pencil, CheckCircle2, ShieldCheck, BarChart3, ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import AnimatedCounter from '../components/AnimatedCounter';
import { CLIENTS } from '../data/abhiData';
import { useSite } from '../context/SiteContext';

const CATEGORIES = ['All', 'MERN & Dynamic CMS', 'AI & Conversational Web', 'Full Stack Web & CMS', 'Backend & Security'];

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
        breadcrumbs={[{ label: 'Projects' }]}
        title="Projects & Featured Builds"
        subtitle="MERN stack platforms, AI-integrated chat apps, RESTful APIs, and responsive React.js builds by Abhishek Kumar Singh."
      />
      <section className="bg-[#f2f5f9] border-b border-[#cbd5e1]">
        <div className="abhi-container py-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: '2', label: 'Flagship MERN + AI Projects' },
            { value: '9.27', label: 'B.Tech CSE CGPA' },
            { value: '100%', label: 'Database-Driven CMS Builds' },
            { value: '24x7', label: 'Live on Vercel & GitHub' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-[#cbd5e1] p-4 abhi-card-lift">
              <p className="font-heading text-[24px] font-medium text-[#0b2545]">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white">
        <div className="abhi-container py-12 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {dynamicCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 text-[12px] sm:text-[14px] rounded-[4px] border transition-colors cursor-pointer ${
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
            {visibleClients.map((client) => {
              const imgUrl = client.imageUrl || settings.images.clientImages?.[client.name];
              return (
                <div key={client.id || client.name} className="border border-[#cbd5e1] p-4 sm:p-5 flex flex-col gap-3 abhi-card-lift">
                  <div className="grid grid-cols-2 gap-3 items-center">
                    <div
                      className={`w-full h-20 sm:h-24 border border-[#cbd5e1] flex items-center justify-center overflow-hidden ${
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
                        <Building2 className="w-6 h-6 sm:w-7 sm:h-7 text-[#0b2545]/40" />
                      )}
                    </div>
                    <div className="flex flex-col items-start gap-2 min-w-0">
                      <h2 className="font-heading text-[16px] sm:text-[19px] font-medium text-[#0b2545] leading-snug">
                        {client.name}
                      </h2>
                      {isAdmin && (
                        <Link
                          to="/admin/manage?tab=images"
                          className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[11px] font-medium px-2 py-0.5 rounded-[4px] shrink-0"
                        >
                          <Pencil className="w-3 h-3" /> Edit
                        </Link>
                      )}
                    </div>
                  </div>
                  <span className="text-[12px] bg-[#f2f5f9] border border-[#cbd5e1] px-2.5 py-0.5 text-[#1b75bc] w-fit">
                    {client.category}
                  </span>
                  <p className="text-[15px] text-[#222] leading-relaxed">{client.work}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="bg-[#f2f5f9] border-t border-[#cbd5e1]">
        <Reveal className="abhi-container py-12 flex flex-col gap-8">
          <div>
            <h2 className="font-heading text-[26px] font-medium text-[#0b2545]">
              Flagship Project Highlights
            </h2>
            <p className="text-[15px] text-[#64748b] mt-1">
              Hands-on MERN stack, Grok API, and database-driven web engineering builds.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                tag: 'MERN Stack CMS',
                title: 'Portfolio Website (MERN)',
                desc: 'Developed a dynamic portfolio platform with database-driven content management, structured schemas for skills, education & projects, and backend APIs for real-time updates without code changes.',
              },
              {
                icon: BarChart3,
                tag: 'MERN + Grok API',
                title: 'AI Chat App with Context Memory',
                desc: 'Built a real-time AI chat application with memory-based context handling for personalized responses, Grok API integration, optimized RESTful APIs, and a responsive React UI.',
              },
              {
                icon: CheckCircle2,
                tag: 'Security & Architecture',
                title: 'Hardened Serverless REST APIs',
                desc: 'Implemented stateless HMAC admin auth, IP rate limiting, NoSQL sanitization, and MongoDB binary media storage for smooth Vercel deployments.',
              },
            ].map(({ icon: Icon, tag, title, desc }) => (
              <div key={title} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-3 abhi-card-lift">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[#1b75bc] bg-[#f2f5f9] border border-[#cbd5e1] px-2.5 py-0.5">
                    {tag}
                  </span>
                  <Icon className="w-5 h-5 text-[#f7941d]" />
                </div>
                <h3 className="font-heading text-[19px] font-medium text-[#0b2545]">{title}</h3>
                <p className="text-[14px] text-[#222] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0b2545] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-[22px] font-medium">Collaborate with DevMagnets</h3>
              <p className="text-[14px] text-slate-200 mt-1">
                Looking for a Full Stack MERN Developer or a custom web/AI application? Let’s connect.
              </p>
            </div>
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 bg-[#f7941d] hover:opacity-95 text-[#0b2545] font-medium text-[14px] px-5 py-3 rounded-[4px] shrink-0"
            >
              Request a Proposal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
