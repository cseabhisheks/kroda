import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Building2, Pencil } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import { SERVICE_DIVISIONS } from '../data/abhiData';
import { useSite } from '../context/SiteContext';
import { apiUrl } from '../config/api';

export function ContactUsPage() {
  const { settings, isAdmin } = useSite();
  const contact = settings.contact;
  const [form, setForm] = useState({
    type: 'contact',
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceDivision: 'General Enquiry',
    message: '',
    consent: true,
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await fetch(apiUrl('/api/enquiries'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to send message');
      setStatus({ type: 'success', message: `${data.message} (Ref: ${data.referenceId})` });
      setForm({
        type: 'contact',
        name: '',
        company: '',
        email: '',
        phone: '',
        serviceDivision: 'General Enquiry',
        message: '',
        consent: true,
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        breadcrumbs={[{ label: 'Contact Us' }]}
        title="Contact DevMagnets"
        subtitle="Connect with Abhishek Kumar Singh in Noida, Sector-49 (+91 9311450431 • singhabhishek.engineer@gmail.com)."
      />

      <section className="bg-white">
        <Reveal className="abhi-container py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form Left */}
          <div className="lg:col-span-7">
            <h2 className="font-heading text-[26px] font-medium text-[#0b2545] mb-4">
              Send a message
            </h2>
            <form onSubmit={handleSubmit} className="border border-[#cbd5e1] p-6 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Company</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Department / Division</label>
                <select
                  value={form.serviceDivision}
                  onChange={(e) => setForm({ ...form, serviceDivision: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px] bg-white"
                >
                  <option value="General Enquiry">General Enquiry</option>
                  {SERVICE_DIVISIONS.map((d) => (
                    <option key={d.slug} value={d.title}>
                      {d.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Message *</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>

              {status.message && (
                <div
                  className={`p-3.5 text-[14px] border ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-red-50 border-red-300 text-red-900'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#1b75bc] hover:bg-[#145d96] disabled:opacity-60 text-white px-6 py-3.5 rounded-[4px] text-[15px] cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>

          {/* Office Details & Location Map Right */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="border border-[#cbd5e1] p-6 flex flex-col gap-4 bg-[#f2f5f9]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-[22px] font-medium text-[#0b2545]">
                  Office Address, Email &amp; Phone
                </h2>
                {isAdmin && (
                  <Link
                    to="/admin?tab=contact"
                    className="inline-flex items-center gap-1 bg-[#f7941d] text-[#0b2545] text-[12px] font-medium px-2.5 py-1 rounded-[4px]"
                  >
                    <Pencil className="w-3 h-3" /> Edit Contact
                  </Link>
                )}
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-[#1b75bc] shrink-0 mt-0.5" />
                <div className="text-[15px]">
                  <p className="font-semibold text-[#0b2545]">Studio &amp; Base</p>
                  <p className="text-[#222]">{contact.adminOffice}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1b75bc] shrink-0 mt-0.5" />
                <div className="text-[15px]">
                  <p className="font-semibold text-[#0b2545]">Developer Profiles</p>
                  <p className="text-[#222]">github.com/cseabhisheks • linkedin.com/in/cseabhisheks</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#1b75bc] shrink-0 mt-0.5" />
                <div className="text-[15px]">
                  <p className="font-semibold text-[#0b2545]">Phone</p>
                  <p className="text-[#222]">{(contact.phones || []).join(' / ')}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#1b75bc] shrink-0 mt-0.5" />
                <div className="text-[15px]">
                  <p className="font-semibold text-[#0b2545]">Email &amp; Website</p>
                  <p className="text-[#222]">{contact.email}</p>
                  <p className="text-[#64748b] text-[13px] mt-0.5">Website: {contact.cin}</p>
                </div>
              </div>
            </div>

            {/* Location Map Embed */}
            <div className="border border-[#cbd5e1] overflow-hidden">
              <div className="bg-[#0b2545] text-white px-4 py-2.5 text-[14px] font-medium">
                Location Map — Sector-49, Noida, Uttar Pradesh
              </div>
              <iframe
                title="DevMagnets Noida Sector 49 Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.360%2C28.545%2C77.390%2C28.570&layer=mapnik"
                className="w-full h-64 border-0"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const initialDivision = searchParams.get('division') || SERVICE_DIVISIONS[0].title;
  const initialService = searchParams.get('service') || '';

  const [form, setForm] = useState({
    type: 'quote',
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceDivision: initialDivision,
    subService: initialService,
    cityOrStates: '',
    monthlyVolume: '',
    message: '',
    consent: true,
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialDivision) {
      setForm((prev) => ({ ...prev, serviceDivision: initialDivision, subService: initialService }));
    }
  }, [initialDivision, initialService]);

  const currentDiv =
    SERVICE_DIVISIONS.find((d) => d.title === form.serviceDivision) || SERVICE_DIVISIONS[0];

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await fetch(apiUrl('/api/enquiries'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to submit quote request');
      setStatus({ type: 'success', message: `${data.message} (Ref: ${data.referenceId})` });
      setForm({
        type: 'quote',
        name: '',
        company: '',
        email: '',
        phone: '',
        serviceDivision: SERVICE_DIVISIONS[0].title,
        subService: '',
        cityOrStates: '',
        monthlyVolume: '',
        message: '',
        consent: true,
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        breadcrumbs={[{ label: 'Request a Quote' }]}
        title="Request a Quote"
        subtitle="Business Enquiry Form — Share your operational scope, target geography, and volume."
      />
      <section className="bg-white">
        <Reveal direction="right" className="abhi-container py-12 max-w-4xl">
          <form onSubmit={handleSubmit} className="border border-[#cbd5e1] p-6 sm:p-8 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Organisation / Bank / NBFC *</label>
                <input
                  type="text"
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Business Email *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Service Division *</label>
                <select
                  value={form.serviceDivision}
                  onChange={(e) =>
                    setForm({ ...form, serviceDivision: e.target.value, subService: '' })
                  }
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px] bg-white"
                >
                  {SERVICE_DIVISIONS.map((d) => (
                    <option key={d.slug} value={d.title}>
                      {d.code} – {d.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Specific Service</label>
                <select
                  value={form.subService}
                  onChange={(e) => setForm({ ...form, subService: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px] bg-white"
                >
                  <option value="">All / Multiple in {currentDiv.title}</option>
                  {currentDiv.subServices.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Target Cities / States</label>
                <input
                  type="text"
                  value={form.cityOrStates}
                  onChange={(e) => setForm({ ...form, cityOrStates: e.target.value })}
                  placeholder="e.g. Pan-India, Maharashtra, Delhi NCR"
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Estimated Monthly Volume / Seats</label>
                <input
                  type="text"
                  value={form.monthlyVolume}
                  onChange={(e) => setForm({ ...form, monthlyVolume: e.target.value })}
                  placeholder="e.g. 5,000 cases/month or 25 seats"
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-medium text-[#0b2545] mb-1">
                Project Requirements &amp; SLA Expectations *
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
              />
            </div>

            <label className="flex items-start gap-2.5 text-[14px] text-[#222]">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-1"
              />
              <span>
                I authorize Abhi (DevMagnets) to contact me regarding this business enquiry.
              </span>
            </label>

            {status.message && (
              <div
                className={`p-3.5 text-[14px] border ${
                  status.type === 'success'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}
              >
                {status.message}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#1b75bc] hover:bg-[#145d96] disabled:opacity-60 text-white px-6 py-3.5 rounded-[4px] text-[15px] cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Business Enquiry'}
              </button>
            </div>
          </form>
        </Reveal>
      </section>
    </div>
  );
}
