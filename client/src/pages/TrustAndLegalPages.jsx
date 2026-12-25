import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import { COMPANY_INFO } from '../data/krodaData';
import { apiUrl } from '../config/api';

export function ReportFraudPage() {
  const [form, setForm] = useState({
    reporterName: '',
    phone: '',
    email: '',
    cityOrPinCode: '',
    visitDate: '',
    executiveNameOrId: '',
    description: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    try {
      const res = await fetch(apiUrl('/api/fraud-reports'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to submit report');
      setStatus({ type: 'success', message: `${data.message} (Ref: ${data.referenceId})` });
      setForm({
        reporterName: '',
        phone: '',
        email: '',
        cityOrPinCode: '',
        visitDate: '',
        executiveNameOrId: '',
        description: '',
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  }

  return (
    <div>
      <PageBanner
        breadcrumbs={[{ label: 'Report Fraud' }]}
        title="Report Fraud or Verify a Field Visit"
        subtitle="If someone visited your residence or business claiming to represent Kroda Infotech, verify or report concerns here."
      />
      <section className="bg-white">
        <Reveal className="kroda-container py-12 max-w-3xl">
          <form onSubmit={handleSubmit} className="border border-[#cbd5e1] p-6 sm:p-8 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={form.reporterName}
                  onChange={(e) => setForm({ ...form, reporterName: e.target.value })}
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
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">City / Pin Code *</label>
                <input
                  type="text"
                  required
                  value={form.cityOrPinCode}
                  onChange={(e) => setForm({ ...form, cityOrPinCode: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Executive Name / ID (if known)</label>
                <input
                  type="text"
                  value={form.executiveNameOrId}
                  onChange={(e) => setForm({ ...form, executiveNameOrId: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Incident Details *</label>
              <textarea
                rows={4}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
              />
            </div>
            {status.message && (
              <div className={`p-3.5 text-[14px] border ${status.type === 'success' ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-red-50 border-red-300 text-red-900'}`}>
                {status.message}
              </div>
            )}
            <button type="submit" className="bg-[#0b2545] text-white px-6 py-3 rounded-[4px] text-[15px] w-fit cursor-pointer">
              Submit Fraud Report
            </button>
          </form>
        </Reveal>
      </section>
    </div>
  );
}

export function GrievancesPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Service Quality',
    referenceNumber: '',
    details: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    try {
      const res = await fetch(apiUrl('/api/grievances'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to submit grievance');
      setStatus({ type: 'success', message: `${data.message} (Ref: ${data.referenceId})` });
      setForm({ name: '', email: '', phone: '', category: 'Service Quality', referenceNumber: '', details: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  }

  return (
    <div>
      <PageBanner
        breadcrumbs={[{ label: 'Grievances' }]}
        title="Grievance Redressal"
        subtitle={`Escalate operational, privacy, or service concerns to ${COMPANY_INFO.grievanceEmail}.`}
      />
      <section className="bg-white">
        <Reveal direction="right" className="kroda-container py-12 max-w-3xl">
          <form onSubmit={handleSubmit} className="border border-[#cbd5e1] p-6 sm:p-8 flex flex-col gap-4">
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
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px] bg-white"
                >
                  <option value="Service Quality">Service Quality</option>
                  <option value="Field Visit Conduct">Field Visit Conduct</option>
                  <option value="Data Privacy">Data Privacy</option>
                  <option value="HR & Payroll">HR &amp; Payroll</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Grievance Details *</label>
              <textarea
                rows={4}
                required
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
              />
            </div>
            {status.message && (
              <div className={`p-3.5 text-[14px] border ${status.type === 'success' ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-red-50 border-red-300 text-red-900'}`}>
                {status.message}
              </div>
            )}
            <button type="submit" className="bg-[#1b75bc] text-white px-6 py-3 rounded-[4px] text-[15px] w-fit cursor-pointer">
              Register Grievance
            </button>
          </form>
        </Reveal>
      </section>
    </div>
  );
}

export function LegalPage({ title, summary, points }) {
  return (
    <div>
      <PageBanner breadcrumbs={[{ label: title }]} title={title} subtitle={summary} />
      <section className="bg-white">
        <Reveal className="kroda-container py-12 max-w-4xl flex flex-col gap-4">
          {points.map((pt) => (
            <div key={pt.heading} className="border-b border-[#cbd5e1] pb-4">
              <h2 className="font-heading text-[20px] font-medium text-[#0b2545] mb-1">{pt.heading}</h2>
              <p className="text-[15px] text-[#222] leading-relaxed">{pt.body}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </div>
  );
}
