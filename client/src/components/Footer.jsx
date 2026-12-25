import { Link } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { COMPANY_INFO, SERVICE_DIVISIONS } from '../data/abhiData';
import { useSite } from '../context/SiteContext';

export default function Footer() {
  const { settings, isAdmin } = useSite();
  const contact = settings.contact;
  const phones = contact.phones?.length ? contact.phones : COMPANY_INFO.phones;

  return (
    <footer className="mt-auto">
      {/* Orange Enquiry Band (per design spec) */}
      <section className="bg-[var(--abhi-orange)] text-[#0b2545] transition-colors">
        <div className="abhi-container py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="font-heading text-[26px] sm:text-[32px] font-medium text-[#0b2545]">
              Have a project or role in mind?
            </h2>
            <p className="text-[16px] text-[#0b2545] mt-1">
              Connect with Abhishek Kumar Singh (DevMagnets) for MERN stack web apps, RESTful APIs, or AI integrations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/request-a-quote"
              className="bg-[var(--abhi-navy)] hover:opacity-90 text-white px-6 py-3.5 rounded-[4px] text-[15px] transition-colors"
            >
              Request a Quote
            </Link>
            <a
              href={`tel:${phones[0]}`}
              className="font-heading font-medium text-[16px] text-[#0b2545] underline underline-offset-4"
            >
              {phones.join(' / ')}
            </a>
          </div>
        </div>
      </section>

      {/* Deep Navy Footer (matching Figma 1:172) */}
      <div className="bg-[var(--abhi-navy)] text-white transition-colors">
        <div className="abhi-container py-10 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700 pb-6">
            <div className="flex items-center gap-3">
              <Link to="/" className="bg-white logo-badge px-3 py-1.5 rounded-[4px] inline-block w-fit">
                <img
                  src={
                    !settings.images.logoUrl || settings.images.logoUrl.includes('kroda-logo')
                      ? '/abhi-logo.png'
                      : settings.images.logoUrl
                  }
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith('/abhi-logo.png')) {
                      e.currentTarget.src = '/abhi-logo.png';
                    }
                  }}
                  alt="DevMagnets – Abhishek Kumar Singh"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              {isAdmin && (
                <Link
                  to="/admin?tab=images"
                  className="inline-flex items-center gap-1 text-[12px] bg-[#f7941d] text-[#0b2545] font-medium px-2.5 py-1 rounded-[4px]"
                >
                  <Pencil className="w-3 h-3" /> Edit Logo
                </Link>
              )}
            </div>
            <p className="text-[14px] text-slate-300">
              {COMPANY_INFO.name} • {COMPANY_INFO.tagline}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col gap-1.5">
              <p className="font-heading text-[18px] font-medium mb-1">About</p>
              <Link to="/about" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Company Overview
              </Link>
              <Link to="/our-mission" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Our Mission &amp; Vision
              </Link>
              <Link to="/our-values" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Our Values
              </Link>
              <Link to="/about/leadership" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Leadership
              </Link>
              <Link to="/about/network" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Pan-India Network
              </Link>
              <Link to="/why-choose-us" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Why Choose Us
              </Link>
              <Link to="/our-approach" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Our Approach
              </Link>
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="font-heading text-[18px] font-medium mb-1">Our Services</p>
              {SERVICE_DIVISIONS.map((div) => (
                <Link
                  key={div.slug}
                  to={`/services/${div.slug}`}
                  className="text-[14px] text-slate-200 hover:text-[#f7941d]"
                >
                  {div.title}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="font-heading text-[18px] font-medium mb-1">Explore</p>
              <Link to="/our-services" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                All Services Overview
              </Link>
              <Link to="/industries" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Industries We Serve
              </Link>
              <Link to="/technology" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Technology
              </Link>
              <Link to="/clients" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Projects &amp; Case Studies
              </Link>
              <Link to="/careers" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Careers
              </Link>
              <Link to="/request-a-quote" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Request a Quote
              </Link>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-heading text-[18px] font-medium">Contact</p>
                {isAdmin && (
                  <Link
                    to="/admin?tab=contact"
                    className="inline-flex items-center gap-1 text-[11px] bg-[#f7941d] text-[#0b2545] font-medium px-2 py-0.5 rounded-[4px]"
                  >
                    <Pencil className="w-3 h-3" /> Edit
                  </Link>
                )}
              </div>
              {phones.map((ph) => (
                <a key={ph} href={`tel:${ph}`} className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                  {ph}
                </a>
              ))}
              <Link to="/contact" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Contact Us &amp; Offices
              </Link>
              <Link to="/report-fraud" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Report fraud
              </Link>
              <Link to="/grievances" className="text-[14px] text-slate-200 hover:text-[#f7941d]">
                Grievances
              </Link>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-6 text-[13px] text-slate-300 flex flex-col gap-1">
            <p>Location: {contact.registeredOffice} • Email: {contact.email || COMPANY_INFO.email}</p>
            <p>
              GitHub:{' '}
              <a href={COMPANY_INFO.github} target="_blank" rel="noreferrer" className="hover:text-[#f7941d] underline">
                github.com/cseabhisheks
              </a>{' '}
              • LinkedIn:{' '}
              <a href={COMPANY_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#f7941d] underline">
                linkedin.com/in/cseabhisheks
              </a>{' '}
            </p>
            <p className="flex flex-wrap gap-x-2 gap-y-1 mt-1">
              <span>© {new Date().getFullYear()} {COMPANY_INFO.name} — {COMPANY_INFO.founderName}</span>
              <span>|</span>
              <Link to="/privacy" className="hover:text-white">Privacy</Link>
              <span>|</span>
              <Link to="/terms" className="hover:text-white">Terms</Link>
              <span>|</span>
              <Link to="/data-security" className="hover:text-white">Data security</Link>
              <span>|</span>
              <Link to="/accessibility" className="hover:text-white">Accessibility</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
