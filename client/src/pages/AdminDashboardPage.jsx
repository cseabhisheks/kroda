import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import {
  Activity,
  Briefcase,
  CheckCircle2,
  Clock,
  Globe,
  Image as ImageIcon,
  Inbox,
  Layers,
  UserCircle2,
} from 'lucide-react';
import AdminShell from '../components/AdminShell';
import Reveal from '../components/Reveal';
import AnimatedCounter from '../components/AnimatedCounter';
import { useSite } from '../context/SiteContext';
import { apiUrl } from '../config/api';
import {
  SERVICE_DIVISIONS,
  HOME_STATS,
  NETWORK_STATS,
  LEADERSHIP,
} from '../data/krodaData';

export default function AdminDashboardPage() {
  const [searchParams] = useSearchParams();
  const legacyTab = searchParams.get('tab');

  // Redirect ?tab=contact|images|cards|submissions to /admin/manage
  if (
    legacyTab === 'contact' ||
    legacyTab === 'images' ||
    legacyTab === 'cards' ||
    legacyTab === 'submissions'
  ) {
    return <Navigate to={`/admin/manage?tab=${legacyTab}`} replace />;
  }

  const { settings, isAdmin, adminToken } = useSite();

  const [submissions, setSubmissions] = useState({
    enquiries: [],
    applications: [],
    fraudReports: [],
    grievances: [],
  });
  const [healthInfo, setHealthInfo] = useState(null);
  const [jobsList, setJobsList] = useState([]);

  useEffect(() => {
    if (isAdmin && adminToken) {
      fetch(apiUrl('/api/admin/submissions'), {
        headers: { 'x-admin-token': adminToken },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setSubmissions({
              enquiries: data.enquiries || [],
              applications: data.applications || [],
              fraudReports: data.fraudReports || [],
              grievances: data.grievances || [],
            });
          }
        })
        .catch(() => {});
      fetch(apiUrl('/api/health'))
        .then((res) => res.json())
        .then((data) => setHealthInfo(data))
        .catch(() => {});
      fetch(apiUrl('/api/careers/jobs'))
        .then((res) => res.json())
        .then((data) => setJobsList(data.jobs || []))
        .catch(() => {});
    }
  }, [isAdmin, adminToken]);

  const allSubmissionsFlat = useMemo(
    () => [
      ...submissions.enquiries,
      ...submissions.applications,
      ...submissions.fraudReports,
      ...submissions.grievances,
    ],
    [submissions]
  );

  const statusCounts = useMemo(() => {
    const counts = { new: 0, pending: 0, working: 0, solved: 0 };
    for (const item of allSubmissionsFlat) {
      const s = item.status || 'new';
      if (counts[s] !== undefined) counts[s] += 1;
    }
    return counts;
  }, [allSubmissionsFlat]);

  const totalSubmissionsCount = allSubmissionsFlat.length;
  const heroSlideCount = (settings.images?.heroBannerUrls || []).length;
  const divisionImgCount = Object.values(settings.images?.divisionImages || {}).filter(Boolean).length;

  return (
    <AdminShell
      title="Admin Dashboard"
      subtitle="Monitor live system health, submission counts, and Kroda’s operational directory."
    >
      <div className="kroda-container py-10 flex flex-col gap-10">
        {/* Section 1: Live System & Queue Overview */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-[24px] font-medium text-[#0b2545]">
              System &amp; Queue Overview
            </h2>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/admin/manage?tab=submissions"
                className="text-[14px] font-medium text-[#1b75bc] hover:underline"
              >
                Open Submissions ({totalSubmissionsCount}) →
              </Link>
              <Link
                to="/admin/manage?tab=images"
                className="text-[14px] text-[#1b75bc] hover:underline"
              >
                Manage Images →
              </Link>
              <Link
                to="/admin/manage?tab=contact"
                className="text-[14px] text-[#1b75bc] hover:underline"
              >
                Manage Contact →
              </Link>
            </div>
          </div>

          <Reveal className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-[#cbd5e1] p-4 kroda-card-lift">
              <div className="flex items-center justify-between text-[#64748b] text-[13px]">
                <span>Backend Status</span>
                <Activity className="w-4 h-4 text-[#1b75bc]" />
              </div>
              <p className="font-heading text-[22px] font-medium text-[#0b2545] mt-1 capitalize">
                {healthInfo?.status === 'ok' ? 'Online' : 'Checking...'}
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5 truncate">
                DB: {healthInfo?.database || 'mongodb'}
              </p>
            </div>
            <div className="bg-white border border-[#cbd5e1] p-4 kroda-card-lift">
              <div className="flex items-center justify-between text-[#64748b] text-[13px]">
                <span>Active Hero Slides</span>
                <ImageIcon className="w-4 h-4 text-[#1b75bc]" />
              </div>
              <p className="font-heading text-[22px] font-medium text-[#0b2545] mt-1">
                <AnimatedCounter value={heroSlideCount} /> Slides
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5">
                {divisionImgCount}/8 Divisions set
              </p>
            </div>
            <div className="bg-white border border-[#cbd5e1] p-4 kroda-card-lift">
              <div className="flex items-center justify-between text-[#64748b] text-[13px]">
                <span>Open Queue</span>
                <Clock className="w-4 h-4 text-[#f7941d]" />
              </div>
              <p className="font-heading text-[22px] font-medium text-[#0b2545] mt-1">
                <AnimatedCounter value={statusCounts.new + statusCounts.pending + statusCounts.working} /> Active
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5">
                {statusCounts.new} New • {statusCounts.working} Working
              </p>
            </div>
            <div className="bg-white border border-[#cbd5e1] p-4 kroda-card-lift">
              <div className="flex items-center justify-between text-[#64748b] text-[13px]">
                <span>Solved Cases</span>
                <CheckCircle2 className="w-4 h-4 text-[#1b75bc]" />
              </div>
              <p className="font-heading text-[22px] font-medium text-[#0b2545] mt-1">
                <AnimatedCounter value={statusCounts.solved} /> Resolved
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5">
                Out of {totalSubmissionsCount} total
              </p>
            </div>
          </Reveal>

          {/* Quick Submissions Summary Strip */}
          <Reveal delay={60} className="bg-[#f2f5f9] border border-[#cbd5e1] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 kroda-card-lift">
            <div className="flex items-start gap-3">
              <Inbox className="w-5 h-5 text-[#1b75bc] shrink-0 mt-0.5" />
              <div>
                <p className="font-heading text-[17px] font-medium text-[#0b2545]">
                  Customer &amp; Career Submissions ({totalSubmissionsCount})
                </p>
                <p className="text-[14px] text-[#64748b]">
                  {submissions.enquiries.length} Enquiries &amp; Quotes •{' '}
                  {submissions.applications.length} Career Applications •{' '}
                  {submissions.fraudReports.length} Fraud Reports •{' '}
                  {submissions.grievances.length} Grievances
                </p>
              </div>
            </div>
            <Link
              to="/admin/manage?tab=submissions"
              className="bg-[var(--kroda-blue)] hover:opacity-95 text-white px-5 py-2.5 rounded-[4px] text-[14px] font-medium w-fit shrink-0"
            >
              Manage Submissions →
            </Link>
          </Reveal>
        </section>

        {/* Section 2: Operations & Directory */}
        <section className="flex flex-col gap-6 border-t border-[#cbd5e1] pt-8">
          <Reveal className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2.5 border-b border-[#cbd5e1] pb-3">
              <Globe className="w-5 h-5 text-[#1b75bc]" />
              <div>
                <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                  Kroda Operational Footprint
                </h2>
                <p className="text-[13px] text-[#64748b]">
                  Published capacity figures across Home, About, and Pan-India Network pages.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[...HOME_STATS, ...NETWORK_STATS].map((stat) => (
                <div key={stat.label} className="bg-[#f2f5f9] border border-[#cbd5e1] p-3.5 kroda-card-lift">
                  <p className="font-heading text-[20px] font-medium text-[#0b2545]">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="text-[13px] text-[#64748b] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={60} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
              <div className="flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-[#1b75bc]" />
                <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                  Service Divisions &amp; Sub-Services ({SERVICE_DIVISIONS.length})
                </h2>
              </div>
              <Link to="/our-services" className="text-[13px] text-[#1b75bc] hover:underline">
                View All Services →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SERVICE_DIVISIONS.map((div) => (
                <div key={div.slug} className="border border-[#cbd5e1] p-4 bg-[#f2f5f9] kroda-card-lift">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-heading text-[15px] font-medium text-[#0b2545]">
                      {div.code} – {div.title}
                    </p>
                    <Link
                      to={`/services/${div.slug}`}
                      className="text-[12px] text-[#1b75bc] hover:underline shrink-0"
                    >
                      Open →
                    </Link>
                  </div>
                  <p className="text-[13px] text-[#64748b] mt-1">
                    {div.subServices.length} sub-services:{' '}
                    {div.subServices.map((s) => s.title).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-[#1b75bc]" />
                <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                  Active Career Openings ({jobsList.length})
                </h2>
              </div>
              <Link to="/admin/manage?tab=cards" className="text-[13px] text-[#1b75bc] hover:underline">
                Manage Job Openings →
              </Link>
            </div>
            <div className="divide-y divide-[#cbd5e1]">
              {jobsList.map((job) => (
                <div
                  key={job._id || job.title}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-medium text-[15px] text-[#0b2545]">{job.title}</p>
                    <p className="text-[13px] text-[#64748b]">
                      {job.department} • {job.location} • Exp: {job.experience}
                    </p>
                  </div>
                  <span className="text-[12px] font-medium bg-[#f2f5f9] border border-[#cbd5e1] text-[#1b75bc] px-2.5 py-1 w-fit">
                    {job.employmentType}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
            {(() => {
              const hiddenLeadership = new Set(settings.customContent?.hiddenBuiltins?.leadership || []);
              const allLeadership = [
                ...LEADERSHIP.filter((p) => !hiddenLeadership.has(p.name)),
                ...(settings.customContent?.leadership || []),
              ];
              return (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
                    <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                      Leadership Roster ({allLeadership.length})
                    </h2>
                    <div className="flex items-center gap-4">
                      <Link
                        to="/admin/manage?tab=cards&section=leadership"
                        className="text-[13px] text-[#1b75bc] hover:underline"
                      >
                        Manage Photos &amp; Cards →
                      </Link>
                      <Link to="/about/leadership" className="text-[13px] text-[#1b75bc] hover:underline">
                        View Leadership Page →
                      </Link>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {allLeadership.map((person) => {
                      const photoUrl =
                        person.imageUrl || settings.images?.leadershipImages?.[person.name];
                      return (
                        <div
                          key={person.id || person.name}
                          className="border border-[#cbd5e1] p-3.5 bg-[#f2f5f9] kroda-card-lift flex items-start gap-3"
                        >
                          <div className="w-12 h-12 rounded-[4px] border border-[#cbd5e1] bg-white overflow-hidden shrink-0 flex items-center justify-center">
                            {photoUrl ? (
                              <img
                                src={photoUrl}
                                alt={person.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <UserCircle2 className="w-7 h-7 text-[#0b2545]/35" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-heading text-[15px] font-medium text-[#0b2545] truncate">
                              {person.name}
                            </p>
                            <p className="text-[13px] text-[#1b75bc] font-medium">{person.role}</p>
                            <p className="text-[13px] text-[#64748b] mt-1">{person.focus}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Reveal>
        </section>
      </div>
    </AdminShell>
  );
}
