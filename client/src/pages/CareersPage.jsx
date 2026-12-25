import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import CardIcon from '../components/CardIcon';
import { COMPANY_INFO } from '../data/abhiData';
import { useSite } from '../context/SiteContext';
import { apiUrl } from '../config/api';

export default function CareersPage() {
  const { isAdmin } = useSite();
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [selectedRole, setSelectedRole] = useState('');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    roleApplied: '',
    experienceYears: '',
    portfolioOrResumeLink: '',
    notes: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(apiUrl('/api/careers/jobs'))
      .then((res) => res.json())
      .then((data) => {
        if (data.jobs) {
          setJobs(data.jobs);
        }
      })
      .catch(() => {
        setJobs([]);
      })
      .finally(() => setLoadingJobs(false));
  }, []);

  function handleSelectJob(title) {
    setSelectedRole(title);
    setForm((prev) => ({ ...prev, roleApplied: title }));
    document.getElementById('apply-now-form')?.scrollIntoView({ behavior: 'smooth' });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await fetch(apiUrl('/api/careers/apply'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Submission failed');
      setStatus({
        type: 'success',
        message: `${data.message} (Ref: ${data.referenceId})`,
      });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        city: '',
        roleApplied: '',
        experienceYears: '',
        portfolioOrResumeLink: '',
        notes: '',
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
        breadcrumbs={[{ label: 'Careers & Collaboration' }]}
        title="Careers & Collaboration at DevMagnets"
        subtitle="Open for Software Development / Full Stack MERN internships, entry-level SDE roles, and technical collaborations."
      />

      {/* Job Openings */}
      <section className="bg-white">
        <Reveal className="abhi-container py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="font-heading text-[28px] font-medium text-[#0b2545]">Open Roles &amp; Collaborations</h2>
              <p className="text-[15px] text-[#64748b]">
                Based in Noida, Sector-49 • Open to remote &amp; hybrid engineering teams.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[14px] text-[#64748b]">HR Desk: {COMPANY_INFO.careersEmail}</span>
              {isAdmin && (
                <Link
                  to="/admin/manage?tab=cards&section=careers"
                  className="inline-flex items-center gap-1.5 bg-[#f7941d] text-[#0b2545] text-[13px] font-medium px-3.5 py-1.5 rounded-[4px]"
                >
                  + Add Job Opening
                </Link>
              )}
            </div>
          </div>

          {loadingJobs ? (
            <p className="text-[16px] text-[#64748b]">Loading current openings...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.map((job) => (
                <div key={job._id || job.title} className="border border-[#cbd5e1] p-6 flex flex-col gap-3 abhi-card-lift">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <CardIcon icon={Briefcase} />
                      <h3 className="font-heading text-[20px] font-medium text-[#0b2545] leading-snug">{job.title}</h3>
                    </div>
                    <span className="text-[12px] bg-[#f2f5f9] border border-[#cbd5e1] px-2.5 py-1 text-[#1b75bc] shrink-0">
                      {job.employmentType}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#64748b]">
                    {job.department} • {job.location} • Exp: {job.experience}
                  </p>
                  <p className="text-[15px] text-[#222] leading-relaxed">{job.summary}</p>
                  <div className="pt-2 mt-auto">
                    <button
                      type="button"
                      onClick={() => handleSelectJob(job.title)}
                      className="bg-[#1b75bc] hover:bg-[#145d96] text-white text-[14px] px-5 py-2.5 rounded-[4px] cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </section>

      {/* Employee Benefits & Hiring Process */}
      <section className="bg-white border-t border-[#cbd5e1]">
        <Reveal direction="right" className="abhi-container py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="font-heading text-[24px] font-medium text-[#0b2545]">
              Why Build Your Career at Abhi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  title: 'Statutory & Social Security',
                  desc: 'Timely payroll with PF, ESIC, and compliant onboarding across all hubs.',
                },
                {
                  title: 'Fast-Track Promotions',
                  desc: 'Clear progression from Executive / Agent to Team Lead, QA Auditor, and Hub Manager.',
                },
                {
                  title: 'Structured Training',
                  desc: 'Domain induction on BFSI KYC, CRM tools, and Android verification workflows.',
                },
                {
                  title: 'Pan-India Mobility',
                  desc: 'Transfer and leadership opportunities across 29 states and regional centres.',
                },
              ].map((b) => (
                <div key={b.title} className="border border-[#cbd5e1] p-4 bg-[#f2f5f9] abhi-card-lift">
                  <h3 className="font-heading text-[16px] font-medium text-[#0b2545]">{b.title}</h3>
                  <p className="text-[13px] text-[#222] mt-1 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="font-heading text-[24px] font-medium text-[#0b2545]">
              3-Step Hiring Process
            </h2>
            <div className="flex flex-col gap-3">
              {[
                {
                  step: '01',
                  title: 'Application & Screening',
                  desc: 'Submit your profile below; our HR desk reviews location fit and experience within 48 hours.',
                },
                {
                  step: '02',
                  title: 'Role & Domain Assessment',
                  desc: 'Short interview with the Operations / Hub Lead covering communication, process aptitude, or field readiness.',
                },
                {
                  step: '03',
                  title: 'KYC Verification & Onboarding',
                  desc: 'Digital background verification, offer letter issuance, and classroom/app induction.',
                },
              ].map((s) => (
                <div key={s.step} className="border border-[#cbd5e1] p-4 flex items-start gap-3 abhi-card-lift">
                  <span className="font-heading text-[20px] font-medium text-[#f7941d] shrink-0">{s.step}</span>
                  <div>
                    <h3 className="font-heading text-[16px] font-medium text-[#0b2545]">{s.title}</h3>
                    <p className="text-[13px] text-[#222] mt-0.5 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Apply Now Form */}
      <section id="apply-now-form" className="bg-[#f2f5f9] border-t border-[#cbd5e1]">
        <Reveal className="abhi-container py-12 max-w-4xl">
          <h2 className="font-heading text-[28px] font-medium text-[#0b2545] mb-2">Apply Now</h2>
          <p className="text-[15px] text-[#222] mb-6">
            {selectedRole
              ? `Applying for: ${selectedRole}`
              : 'Submit your details and our HR team will reach out for matching roles.'}
          </p>

          <form onSubmit={handleSubmit} className="bg-white border border-[#cbd5e1] p-6 sm:p-8 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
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
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">City / State *</label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Role Applied For *</label>
                <input
                  type="text"
                  required
                  value={form.roleApplied}
                  onChange={(e) => setForm({ ...form, roleApplied: e.target.value })}
                  placeholder="e.g. Field Verification Executive"
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Experience (Years)</label>
                <input
                  type="text"
                  value={form.experienceYears}
                  onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                  placeholder="e.g. 2 years"
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-medium text-[#0b2545] mb-1">
                Resume / LinkedIn Link
              </label>
              <input
                type="text"
                value={form.portfolioOrResumeLink}
                onChange={(e) => setForm({ ...form, portfolioOrResumeLink: e.target.value })}
                placeholder="https://..."
                className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
              />
            </div>

            <div>
              <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Additional Notes</label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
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
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </Reveal>
      </section>
    </div>
  );
}
