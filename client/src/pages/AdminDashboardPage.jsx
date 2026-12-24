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
  RefreshCw,
  Search,
  AlertCircle,
} from 'lucide-react';
import AdminShell from '../components/AdminShell';
import { useSite, parseApiResponse } from '../context/SiteContext';
import { apiUrl } from '../config/api';
import {
  SERVICE_DIVISIONS,
  HOME_STATS,
  NETWORK_STATS,
  LEADERSHIP,
} from '../data/krodaData';

const STATUS_STYLES = {
  new: 'bg-slate-100 text-slate-800 border-slate-300',
  pending: 'bg-amber-50 text-amber-800 border-amber-300',
  working: 'bg-sky-50 text-sky-800 border-sky-300',
  solved: 'bg-emerald-50 text-emerald-800 border-emerald-300',
};

export default function AdminDashboardPage() {
  const [searchParams] = useSearchParams();
  const legacyTab = searchParams.get('tab');

  // Preserve compatibility for ?tab=contact or ?tab=images links
  if (legacyTab === 'contact' || legacyTab === 'images') {
    return <Navigate to={`/admin/manage?tab=${legacyTab}`} replace />;
  }

  const { settings, isAdmin, adminToken } = useSite();

  const [submissions, setSubmissions] = useState({
    enquiries: [],
    applications: [],
    fraudReports: [],
    grievances: [],
  });
  const [subCategory, setSubCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingStatusId, setUpdatingStatusId] = useState('');
  const [healthInfo, setHealthInfo] = useState(null);
  const [jobsList, setJobsList] = useState([]);
  const [refreshingSubs, setRefreshingSubs] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  function fetchSubmissions() {
    if (!isAdmin || !adminToken) return;
    setRefreshingSubs(true);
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
      .catch(() => {})
      .finally(() => setRefreshingSubs(false));
  }

  useEffect(() => {
    if (isAdmin && adminToken) {
      fetchSubmissions();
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

  async function handleStatusChange(type, id, nextStatus) {
    setUpdatingStatusId(id);
    setErrorMsg('');
    try {
      const res = await fetch(apiUrl(`/api/admin/submissions/${type}/${id}/status`), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await parseApiResponse(res);
      if (!res.ok) throw new Error(data.message || 'Failed to update status');
      setSubmissions((prev) => ({
        ...prev,
        [type]: prev[type].map((item) =>
          item._id === id ? { ...item, status: nextStatus } : item
        ),
      }));
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setUpdatingStatusId('');
    }
  }

  const submissionSections = [
    {
      type: 'enquiries',
      title: 'Enquiries & Quotes',
      items: submissions.enquiries,
      searchable: (it) =>
        `${it.name} ${it.company} ${it.email} ${it.phone} ${it.serviceDivision} ${it.message}`,
      renderDetails: (item) => (
        <>
          <p className="font-medium text-[15px] text-[#0b2545]">
            {item.name}{' '}
            <span className="font-normal text-[#64748b]">({item.company || 'Individual'})</span>
            <span className="mx-2 text-[#cbd5e1]">•</span>
            <span className="text-[#1b75bc]">{item.serviceDivision}</span>
            {item.subService ? ` / ${item.subService}` : ''}
          </p>
          <p className="text-[13px] text-[#64748b] mt-0.5">
            {item.email} • {item.phone}
            {item.cityOrStates ? ` • ${item.cityOrStates}` : ''}
            {item.monthlyVolume ? ` • Vol: ${item.monthlyVolume}` : ''}
          </p>
          <p className="text-[14px] text-[#222] mt-2 bg-[#f8fafc] border border-[#cbd5e1] rounded-[4px] px-3 py-2">
            {item.message}
          </p>
        </>
      ),
    },
    {
      type: 'applications',
      title: 'Career Applications',
      items: submissions.applications,
      searchable: (it) => `${it.fullName} ${it.roleApplied} ${it.email} ${it.phone} ${it.city}`,
      renderDetails: (item) => (
        <>
          <p className="font-medium text-[15px] text-[#0b2545]">
            {item.fullName}
            <span className="mx-2 text-[#cbd5e1]">•</span>
            <span className="text-[#1b75bc]">{item.roleApplied}</span>
          </p>
          <p className="text-[13px] text-[#64748b] mt-0.5">
            {item.email} • {item.phone} • {item.city}
            {item.experienceYears ? ` • Exp: ${item.experienceYears}` : ''}
          </p>
          {item.portfolioOrResumeLink && (
            <p className="text-[13px] text-[#1b75bc] mt-1 break-all">
              Resume: {item.portfolioOrResumeLink}
            </p>
          )}
          {item.notes && (
            <p className="text-[14px] text-[#222] mt-2 bg-[#f8fafc] border border-[#cbd5e1] rounded-[4px] px-3 py-2">
              {item.notes}
            </p>
          )}
        </>
      ),
    },
    {
      type: 'fraudReports',
      title: 'Fraud Reports',
      items: submissions.fraudReports,
      searchable: (it) =>
        `${it.reporterName} ${it.cityOrPinCode} ${it.phone} ${it.executiveNameOrId} ${it.description}`,
      renderDetails: (item) => (
        <>
          <p className="font-medium text-[15px] text-[#0b2545]">
            {item.reporterName}
            <span className="mx-2 text-[#cbd5e1]">•</span>
            <span className="text-[#1b75bc]">{item.cityOrPinCode}</span>
          </p>
          <p className="text-[13px] text-[#64748b] mt-0.5">
            {item.phone}
            {item.email ? ` • ${item.email}` : ''}
            {item.executiveNameOrId ? ` • Exec: ${item.executiveNameOrId}` : ''}
            {item.visitDate ? ` • Visit: ${item.visitDate}` : ''}
          </p>
          <p className="text-[14px] text-[#222] mt-2 bg-[#f8fafc] border border-[#cbd5e1] rounded-[4px] px-3 py-2">
            {item.description}
          </p>
        </>
      ),
    },
    {
      type: 'grievances',
      title: 'Grievances',
      items: submissions.grievances,
      searchable: (it) => `${it.name} ${it.category} ${it.email} ${it.phone} ${it.details}`,
      renderDetails: (item) => (
        <>
          <p className="font-medium text-[15px] text-[#0b2545]">
            {item.name}
            <span className="mx-2 text-[#cbd5e1]">•</span>
            <span className="text-[#1b75bc]">{item.category}</span>
          </p>
          <p className="text-[13px] text-[#64748b] mt-0.5">
            {item.email} • {item.phone}
            {item.referenceNumber ? ` • Ref: ${item.referenceNumber}` : ''}
          </p>
          <p className="text-[14px] text-[#222] mt-2 bg-[#f8fafc] border border-[#cbd5e1] rounded-[4px] px-3 py-2">
            {item.details}
          </p>
        </>
      ),
    },
  ];

  const heroSlideCount = (settings.images?.heroBannerUrls || []).length;
  const divisionImgCount = Object.values(settings.images?.divisionImages || {}).filter(Boolean).length;

  return (
    <AdminShell
      title="Admin Dashboard"
      subtitle="Monitor live system health, review customer submissions, and view Kroda’s operational directory."
    >
      <div className="kroda-container py-10 flex flex-col gap-10">
        {errorMsg && (
          <div className="flex items-start gap-2.5 p-4 text-[14px] bg-red-50 border border-red-300 text-red-900">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Section 1: Live System & Queue Overview */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-[24px] font-medium text-[#0b2545]">
              System &amp; Queue Overview
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admin/manage?tab=images"
                className="text-[14px] text-[#1b75bc] hover:underline"
              >
                Manage Images &amp; Hero Slides →
              </Link>
              <Link
                to="/admin/manage?tab=contact"
                className="text-[14px] text-[#1b75bc] hover:underline"
              >
                Manage Contact Details →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-[#cbd5e1] p-4">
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
            <div className="bg-white border border-[#cbd5e1] p-4">
              <div className="flex items-center justify-between text-[#64748b] text-[13px]">
                <span>Active Hero Slides</span>
                <ImageIcon className="w-4 h-4 text-[#1b75bc]" />
              </div>
              <p className="font-heading text-[22px] font-medium text-[#0b2545] mt-1">
                {heroSlideCount} Slides
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5">
                {divisionImgCount}/8 Divisions set
              </p>
            </div>
            <div className="bg-white border border-[#cbd5e1] p-4">
              <div className="flex items-center justify-between text-[#64748b] text-[13px]">
                <span>Open Queue</span>
                <Clock className="w-4 h-4 text-[#f7941d]" />
              </div>
              <p className="font-heading text-[22px] font-medium text-[#0b2545] mt-1">
                {statusCounts.new + statusCounts.pending + statusCounts.working} Active
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5">
                {statusCounts.new} New • {statusCounts.working} Working
              </p>
            </div>
            <div className="bg-white border border-[#cbd5e1] p-4">
              <div className="flex items-center justify-between text-[#64748b] text-[13px]">
                <span>Solved Cases</span>
                <CheckCircle2 className="w-4 h-4 text-[#1b75bc]" />
              </div>
              <p className="font-heading text-[22px] font-medium text-[#0b2545] mt-1">
                {statusCounts.solved} Resolved
              </p>
              <p className="text-[13px] text-[#64748b] mt-0.5">
                Out of {totalSubmissionsCount} total
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Submissions & Status Management */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Inbox className="w-5 h-5 text-[#1b75bc]" />
              <h2 className="font-heading text-[24px] font-medium text-[#0b2545]">
                Customer &amp; Career Submissions ({totalSubmissionsCount})
              </h2>
            </div>
            <button
              type="button"
              onClick={fetchSubmissions}
              disabled={refreshingSubs}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium border border-[#cbd5e1] hover:border-[#1b75bc] bg-white px-3.5 py-2 rounded-[4px] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshingSubs ? 'animate-spin' : ''}`} />
              {refreshingSubs ? 'Refreshing...' : 'Refresh Submissions'}
            </button>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { key: 'enquiries', label: 'Enquiries & Quotes', count: submissions.enquiries.length },
              { key: 'applications', label: 'Career Applications', count: submissions.applications.length },
              { key: 'fraudReports', label: 'Fraud Reports', count: submissions.fraudReports.length },
              { key: 'grievances', label: 'Grievances', count: submissions.grievances.length },
            ].map((card) => {
              const active = subCategory === card.key;
              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => setSubCategory(active ? 'all' : card.key)}
                  className={`text-left bg-white border p-4 transition-colors cursor-pointer ${
                    active ? 'border-[#1b75bc] bg-[#f2f5f9]' : 'border-[#cbd5e1] hover:border-[#1b75bc]'
                  }`}
                >
                  <p className="font-heading text-[24px] font-medium text-[#0b2545]">{card.count}</p>
                  <p className="text-[14px] text-[#64748b] mt-0.5">{card.label}</p>
                </button>
              );
            })}
          </div>

          {/* Search & Filter Toolbar */}
          <div className="bg-[#f2f5f9] border border-[#cbd5e1] p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2 text-[12px] border-b border-[#cbd5e1] pb-3">
              <span className="font-medium text-[#0b2545]">Queue Breakdown:</span>
              <span className="px-2.5 py-0.5 border bg-slate-100 text-slate-800 border-slate-300">
                New: {statusCounts.new}
              </span>
              <span className="px-2.5 py-0.5 border bg-amber-50 text-amber-800 border-amber-300">
                Pending: {statusCounts.pending}
              </span>
              <span className="px-2.5 py-0.5 border bg-sky-50 text-sky-800 border-sky-300">
                Working: {statusCounts.working}
              </span>
              <span className="px-2.5 py-0.5 border bg-emerald-50 text-emerald-800 border-emerald-300">
                Solved: {statusCounts.solved}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, email, phone, company, or message..."
                  className="w-full border border-[#cbd5e1] bg-white rounded-[4px] pl-10 pr-3.5 py-2 text-[14px]"
                />
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[13px] font-medium text-[#0b2545]">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-[#cbd5e1] bg-white rounded-[4px] px-3 py-2 text-[13px]"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="pending">Pending</option>
                  <option value="working">Working</option>
                  <option value="solved">Solved</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { id: 'all', label: 'All Types' },
                { id: 'enquiries', label: 'Enquiries & Quotes' },
                { id: 'applications', label: 'Career Applications' },
                { id: 'fraudReports', label: 'Fraud Reports' },
                { id: 'grievances', label: 'Grievances' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubCategory(tab.id)}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-[4px] border cursor-pointer transition-colors ${
                    subCategory === tab.id
                      ? 'bg-[var(--kroda-navy)] text-white border-[var(--kroda-navy)]'
                      : 'bg-white text-[#222] border-[#cbd5e1] hover:border-[#1b75bc]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submission Lists */}
          {submissionSections
            .filter((section) => subCategory === 'all' || subCategory === section.type)
            .map((section) => {
              const q = searchQuery.trim().toLowerCase();
              const filteredItems = section.items.filter((it) => {
                const matchesStatus =
                  statusFilter === 'all' || (it.status || 'new') === statusFilter;
                const matchesSearch =
                  !q || section.searchable(it).toLowerCase().includes(q);
                return matchesStatus && matchesSearch;
              });
              return (
                <div key={section.type} className="bg-white border border-[#cbd5e1] p-5">
                  <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3 mb-3">
                    <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">
                      {section.title}
                    </h3>
                    <span className="text-[12px] font-medium bg-[#f2f5f9] border border-[#cbd5e1] text-[#0b2545] px-2.5 py-0.5">
                      {filteredItems.length}
                    </span>
                  </div>

                  {filteredItems.length === 0 ? (
                    <p className="text-[14px] text-[#64748b] py-3">
                      No records matching this filter.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#cbd5e1]">
                      {filteredItems.map((item) => {
                        const st = item.status || 'new';
                        const badgeClasses = STATUS_STYLES[st] || STATUS_STYLES.new;
                        return (
                          <div
                            key={item._id}
                            className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                          >
                            <div className="flex-1">{section.renderDetails(item)}</div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span
                                className={`text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 border ${badgeClasses}`}
                              >
                                {st}
                              </span>
                              <select
                                value={st}
                                disabled={updatingStatusId === item._id}
                                onChange={(e) =>
                                  handleStatusChange(section.type, item._id, e.target.value)
                                }
                                aria-label={`Change status for ${item._id}`}
                                className="border border-[#cbd5e1] bg-white px-2.5 py-1.5 text-[13px] rounded-[4px] cursor-pointer"
                              >
                                <option value="new">New</option>
                                <option value="pending">Pending</option>
                                <option value="working">Working</option>
                                <option value="solved">Solved</option>
                              </select>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
        </section>

        {/* Section 3: Operations & Directory */}
        <section className="flex flex-col gap-6 border-t border-[#cbd5e1] pt-8">
          <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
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
                <div key={stat.label} className="bg-[#f2f5f9] border border-[#cbd5e1] p-3.5">
                  <p className="font-heading text-[20px] font-medium text-[#0b2545]">
                    {stat.value}
                  </p>
                  <p className="text-[13px] text-[#64748b] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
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
                <div key={div.slug} className="border border-[#cbd5e1] p-4 bg-[#f2f5f9]">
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
          </div>

          <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-[#1b75bc]" />
                <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                  Active Career Openings ({jobsList.length})
                </h2>
              </div>
              <Link to="/careers" className="text-[13px] text-[#1b75bc] hover:underline">
                View Careers Page →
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
          </div>

          <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
              <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                Leadership Roster ({LEADERSHIP.length})
              </h2>
              <Link to="/about/leadership" className="text-[13px] text-[#1b75bc] hover:underline">
                View Leadership Page →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {LEADERSHIP.map((person) => (
                <div key={person.name} className="border border-[#cbd5e1] p-3.5 bg-[#f2f5f9]">
                  <p className="font-heading text-[15px] font-medium text-[#0b2545]">
                    {person.name}
                  </p>
                  <p className="text-[13px] text-[#1b75bc] font-medium">{person.role}</p>
                  <p className="text-[13px] text-[#64748b] mt-1">{person.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
