import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  Image as ImageIcon,
  Phone,
  Inbox,
  Upload,
  Save,
  Trash2,
  Plus,
  Eye,
  EyeOff,
  ExternalLink,
  Search,
  ShieldCheck,
  Building2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Activity,
  Briefcase,
  Layers,
  RefreshCw,
  Clock,
  Globe,
} from 'lucide-react';
import { useSite, parseApiResponse } from '../context/SiteContext';
import { apiUrl } from '../config/api';
import {
  SERVICE_DIVISIONS,
  INDUSTRIES,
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

export default function AdminPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'contact';

  const {
    settings,
    isAdmin,
    adminToken,
    loginAdmin,
    logoutAdmin,
    updateSiteSettings,
    uploadImageFile,
  } = useSite();

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [contactForm, setContactForm] = useState({
    phone1: '',
    phone2: '',
    email: '',
    careersEmail: '',
    grievanceEmail: '',
    registeredOffice: '',
    adminOffice: '',
    cin: '',
  });

  const [imageForm, setImageForm] = useState({
    logoUrl: '',
    heroBannerUrl: '',
    heroBannerUrls: [],
    aboutImageUrl: '',
    lifeAtKrodaImageUrl: '',
    technologyImageUrl: '',
    divisionImages: {},
    industryImages: {},
  });
  const [newHeroUrl, setNewHeroUrl] = useState('');

  const [saveMessage, setSaveMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState('');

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

  useEffect(() => {
    setContactForm({
      phone1: settings.contact.phones?.[0] || '',
      phone2: settings.contact.phones?.[1] || '',
      email: settings.contact.email || '',
      careersEmail: settings.contact.careersEmail || '',
      grievanceEmail: settings.contact.grievanceEmail || '',
      registeredOffice: settings.contact.registeredOffice || '',
      adminOffice: settings.contact.adminOffice || '',
      cin: settings.contact.cin || '',
    });
    setImageForm({
      logoUrl: settings.images.logoUrl || '/kroda-logo.png',
      heroBannerUrl: settings.images.heroBannerUrl || '',
      heroBannerUrls: Array.isArray(settings.images.heroBannerUrls)
        ? settings.images.heroBannerUrls
        : [],
      aboutImageUrl: settings.images.aboutImageUrl || '',
      lifeAtKrodaImageUrl: settings.images.lifeAtKrodaImageUrl || '',
      technologyImageUrl: settings.images.technologyImageUrl || '',
      divisionImages: settings.images.divisionImages || {},
      industryImages: settings.images.industryImages || {},
    });
  }, [settings]);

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
  }, [isAdmin, activeTab, adminToken]);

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

  async function handleLogin(e) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      await loginAdmin(password);
      setPassword('');
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleSaveContact(e) {
    e.preventDefault();
    setSaving(true);
    setSaveMessage({ type: '', text: '' });
    try {
      const res = await updateSiteSettings({
        contact: {
          phones: [contactForm.phone1, contactForm.phone2].filter(Boolean),
          email: contactForm.email,
          careersEmail: contactForm.careersEmail,
          grievanceEmail: contactForm.grievanceEmail,
          registeredOffice: contactForm.registeredOffice,
          adminOffice: contactForm.adminOffice,
          cin: contactForm.cin,
        },
      });
      setSaveMessage({ type: 'success', text: res.message || 'Contact details saved.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveImages(e) {
    e.preventDefault();
    setSaving(true);
    setSaveMessage({ type: '', text: '' });
    try {
      const res = await updateSiteSettings({ images: imageForm });
      setSaveMessage({ type: 'success', text: res.message || 'Images saved.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleFileUpload(file, fieldKey, group = 'root') {
    if (!file) return;
    setUploadingKey(fieldKey);
    setSaveMessage({ type: '', text: '' });
    try {
      const url = await uploadImageFile(file);
      if (group === 'division') {
        setImageForm((prev) => ({
          ...prev,
          divisionImages: { ...prev.divisionImages, [fieldKey]: url },
        }));
      } else if (group === 'industry') {
        setImageForm((prev) => ({
          ...prev,
          industryImages: { ...prev.industryImages, [fieldKey]: url },
        }));
      } else {
        setImageForm((prev) => ({ ...prev, [fieldKey]: url }));
      }
      setSaveMessage({
        type: 'success',
        text: 'Image uploaded. Click "Save All Images" to publish it across the website.',
      });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingKey('');
    }
  }

  async function handleStatusChange(type, id, nextStatus) {
    setUpdatingStatusId(id);
    setSaveMessage({ type: '', text: '' });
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
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUpdatingStatusId('');
    }
  }

  async function handleMultiHeroUpload(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;
    setUploadingKey('heroBannerUrls');
    setSaveMessage({ type: '', text: '' });
    try {
      const uploadedUrls = [];
      for (const file of files) {
        const url = await uploadImageFile(file);
        uploadedUrls.push(url);
      }
      setImageForm((prev) => ({
        ...prev,
        heroBannerUrls: [...(prev.heroBannerUrls || []), ...uploadedUrls],
      }));
      setSaveMessage({
        type: 'success',
        text: `${uploadedUrls.length} hero slide(s) uploaded. Click "Save All Images" to publish.`,
      });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingKey('');
    }
  }

  function handleAddHeroUrl() {
    const trimmed = newHeroUrl.trim();
    if (!trimmed) return;
    setImageForm((prev) => ({
      ...prev,
      heroBannerUrls: [...(prev.heroBannerUrls || []), trimmed],
    }));
    setNewHeroUrl('');
  }

  function handleRemoveHeroSlide(indexToRemove) {
    setImageForm((prev) => ({
      ...prev,
      heroBannerUrls: (prev.heroBannerUrls || []).filter((_, i) => i !== indexToRemove),
    }));
  }

  // Premium Login View
  if (!isAdmin) {
    return (
      <section className="min-h-[75vh] bg-[var(--kroda-mist)] flex items-center justify-center py-14 px-4">
        <div className="w-full max-w-md bg-white border border-[#cbd5e1] rounded-xl shadow-xl overflow-hidden">
          <div className="bg-[var(--kroda-navy)] text-white px-7 py-6 flex items-center justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[var(--kroda-orange)]">
                <ShieldCheck className="w-3.5 h-3.5" /> Kroda Control Center
              </span>
              <h1 className="font-heading text-[24px] font-medium mt-1">Admin Sign In</h1>
            </div>
            <div className="w-11 h-11 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-[var(--kroda-orange)]" />
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-7 flex flex-col gap-5">
            <p className="text-[14px] text-[#64748b] leading-relaxed">
              Sign in to manage website images, hero carousel slides, office contact details, theme
              colors, and customer submissions.
            </p>

            <div>
              <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                Administrator Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full border border-[#cbd5e1] focus:border-[#1b75bc] focus:outline-none rounded-lg px-4 py-3 pr-11 text-[15px]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0b2545] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[12px] text-[#64748b] mt-1.5">
                Configured via server environment variable (<code>ADMIN_PASSWORD</code>).
              </p>
            </div>

            {loginError && (
              <div className="flex items-start gap-2 p-3 text-[13px] bg-red-50 border border-red-200 text-red-800 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-[var(--kroda-blue)] hover:opacity-95 disabled:opacity-60 text-white font-medium py-3 px-5 rounded-lg text-[15px] transition-all cursor-pointer shadow-sm"
            >
              {loggingIn ? 'Authenticating...' : 'Sign In to Admin Panel'}
            </button>

            <div className="text-center pt-1">
              <Link to="/" className="text-[13px] text-[#64748b] hover:text-[#1b75bc]">
                ← Return to Kroda Infotech Website
              </Link>
            </div>
          </form>
        </div>
      </section>
    );
  }

  const navItems = [
    { id: 'contact', label: 'Contact & Offices', icon: Phone, desc: 'Phones, emails & addresses' },
    { id: 'images', label: 'Images & Hero Slides', icon: ImageIcon, desc: 'Logo, banners & divisions' },
    {
      id: 'submissions',
      label: 'Submissions',
      icon: Inbox,
      desc: `${totalSubmissionsCount} total records`,
      badge: totalSubmissionsCount,
    },
    {
      id: 'operations',
      label: 'Operations & Directory',
      icon: Layers,
      desc: 'Divisions, jobs & system health',
    },
  ];

  const submissionSections = [
    {
      type: 'enquiries',
      title: 'Enquiries & Quotes',
      items: submissions.enquiries,
      searchable: (it) => `${it.name} ${it.company} ${it.email} ${it.phone} ${it.serviceDivision} ${it.message}`,
      renderDetails: (item) => (
        <>
          <p className="font-semibold text-[15px] text-[#0b2545]">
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
          <p className="text-[14px] text-[#222] mt-2 bg-[#f8fafc] border border-[#cbd5e1] rounded-lg px-3 py-2">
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
          <p className="font-semibold text-[15px] text-[#0b2545]">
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
            <p className="text-[14px] text-[#222] mt-2 bg-[#f8fafc] border border-[#cbd5e1] rounded-lg px-3 py-2">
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
      searchable: (it) => `${it.reporterName} ${it.cityOrPinCode} ${it.phone} ${it.executiveNameOrId} ${it.description}`,
      renderDetails: (item) => (
        <>
          <p className="font-semibold text-[15px] text-[#0b2545]">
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
          <p className="text-[14px] text-[#222] mt-2 bg-[#f8fafc] border border-[#cbd5e1] rounded-lg px-3 py-2">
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
          <p className="font-semibold text-[15px] text-[#0b2545]">
            {item.name}
            <span className="mx-2 text-[#cbd5e1]">•</span>
            <span className="text-[#1b75bc]">{item.category}</span>
          </p>
          <p className="text-[13px] text-[#64748b] mt-0.5">
            {item.email} • {item.phone}
            {item.referenceNumber ? ` • Ref: ${item.referenceNumber}` : ''}
          </p>
          <p className="text-[14px] text-[#222] mt-2 bg-[#f8fafc] border border-[#cbd5e1] rounded-lg px-3 py-2">
            {item.details}
          </p>
        </>
      ),
    },
  ];

  return (
    <div className="bg-[var(--kroda-mist)] min-h-[82vh]">
      {/* Executive Header Strip */}
      <div className="bg-[var(--kroda-navy)] text-white border-b border-white/10">
        <div className="kroda-container py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-widest text-[var(--kroda-orange)] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kroda Infotech • Administration</span>
            </div>
            <h1 className="font-heading text-[26px] sm:text-[32px] font-medium mt-1">
              Website Control Panel
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[13px] bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Live Site
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 text-[13px] bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-white px-4 py-2 rounded-lg cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="kroda-container py-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-3 flex flex-col gap-1.5 lg:sticky lg:top-24">
          <p className="px-3 pt-1 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
            Workspace Sections
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSaveMessage({ type: '', text: '' });
                  setSearchParams({ tab: item.id });
                }}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--kroda-navy)] text-white shadow-sm'
                    : 'text-[#0b2545] hover:bg-[#f8fafc]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[var(--kroda-orange)]' : 'text-[#1b75bc]'
                    }`}
                  />
                  <div className="truncate">
                    <p className="font-heading text-[14px] font-medium truncate">{item.label}</p>
                    <p
                      className={`text-[11px] truncate ${
                        active ? 'text-slate-300' : 'text-[#64748b]'
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
                {typeof item.badge === 'number' && (
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                      active
                        ? 'bg-[var(--kroda-orange)] text-[#0b2545]'
                        : 'bg-[#f2f5f9] text-[#0b2545] border border-[#cbd5e1]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Right Content Area */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          {/* Live System & Queue Overview Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between text-[#64748b] text-[12px] font-medium">
                <span>Backend Status</span>
                <Activity className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="font-heading text-[18px] font-semibold text-[#0b2545] mt-1 capitalize">
                {healthInfo?.status === 'ok' ? 'Online' : 'Checking...'}
              </p>
              <p className="text-[11px] text-[#64748b] mt-0.5 truncate">
                DB: {healthInfo?.database || 'mongodb'}
              </p>
            </div>
            <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between text-[#64748b] text-[12px] font-medium">
                <span>Active Hero Slides</span>
                <ImageIcon className="w-4 h-4 text-[#1b75bc]" />
              </div>
              <p className="font-heading text-[18px] font-semibold text-[#0b2545] mt-1">
                {(imageForm.heroBannerUrls || []).length} Slides
              </p>
              <p className="text-[11px] text-[#64748b] mt-0.5">
                {Object.values(imageForm.divisionImages || {}).filter(Boolean).length}/8 Divisions set
              </p>
            </div>
            <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between text-[#64748b] text-[12px] font-medium">
                <span>Open Queue</span>
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <p className="font-heading text-[18px] font-semibold text-[#0b2545] mt-1">
                {statusCounts.new + statusCounts.pending + statusCounts.working} Active
              </p>
              <p className="text-[11px] text-[#64748b] mt-0.5">
                {statusCounts.new} New • {statusCounts.working} Working
              </p>
            </div>
            <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between text-[#64748b] text-[12px] font-medium">
                <span>Solved Cases</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="font-heading text-[18px] font-semibold text-[#0b2545] mt-1">
                {statusCounts.solved} Resolved
              </p>
              <p className="text-[11px] text-[#64748b] mt-0.5">
                Out of {totalSubmissionsCount} total
              </p>
            </div>
          </div>

          {saveMessage.text && (
            <div
              className={`flex items-start gap-2.5 p-4 text-[14px] rounded-xl border shadow-sm ${
                saveMessage.type === 'success'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-red-50 border-red-300 text-red-900'
              }`}
            >
              {saveMessage.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
              )}
              <span>{saveMessage.text}</span>
            </div>
          )}

          {/* TAB 1: Contact & Offices */}
          {activeTab === 'contact' && (
            <form onSubmit={handleSaveContact} className="flex flex-col gap-6">
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-5">
                <div className="flex items-center gap-2.5 border-b border-[#cbd5e1] pb-3.5">
                  <Phone className="w-5 h-5 text-[#1b75bc]" />
                  <div>
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Phones &amp; Official Emails
                    </h2>
                    <p className="text-[13px] text-[#64748b]">
                      Synced automatically across the Header, Footer, Contact Us, and Careers pages.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                      Primary Phone
                    </label>
                    <input
                      type="text"
                      value={contactForm.phone1}
                      onChange={(e) => setContactForm({ ...contactForm, phone1: e.target.value })}
                      className="w-full border border-[#cbd5e1] rounded-lg px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                      Secondary Phone
                    </label>
                    <input
                      type="text"
                      value={contactForm.phone2}
                      onChange={(e) => setContactForm({ ...contactForm, phone2: e.target.value })}
                      className="w-full border border-[#cbd5e1] rounded-lg px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                      Business Email
                    </label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full border border-[#cbd5e1] rounded-lg px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                      Careers Email
                    </label>
                    <input
                      type="email"
                      value={contactForm.careersEmail}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, careersEmail: e.target.value })
                      }
                      className="w-full border border-[#cbd5e1] rounded-lg px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                      Grievance Email
                    </label>
                    <input
                      type="email"
                      value={contactForm.grievanceEmail}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, grievanceEmail: e.target.value })
                      }
                      className="w-full border border-[#cbd5e1] rounded-lg px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                      CIN Number
                    </label>
                    <input
                      type="text"
                      value={contactForm.cin}
                      onChange={(e) => setContactForm({ ...contactForm, cin: e.target.value })}
                      className="w-full border border-[#cbd5e1] rounded-lg px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2.5 border-b border-[#cbd5e1] pb-3.5">
                  <Building2 className="w-5 h-5 text-[#1b75bc]" />
                  <div>
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Office Locations
                    </h2>
                    <p className="text-[13px] text-[#64748b]">
                      Displayed in the site footer and Contact Us page.
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                    Administration Office Address
                  </label>
                  <input
                    type="text"
                    value={contactForm.adminOffice}
                    onChange={(e) => setContactForm({ ...contactForm, adminOffice: e.target.value })}
                    className="w-full border border-[#cbd5e1] rounded-lg px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#0b2545] mb-1.5">
                    Registered Office Address
                  </label>
                  <input
                    type="text"
                    value={contactForm.registeredOffice}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, registeredOffice: e.target.value })
                    }
                    className="w-full border border-[#cbd5e1] rounded-lg px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 bg-[var(--kroda-blue)] hover:opacity-95 disabled:opacity-60 text-white px-6 py-3 rounded-lg text-[15px] font-medium cursor-pointer shadow-sm"
                  >
                    <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Contact Details'}
                  </button>
                </div>
              </div>

              {/* Live Contact Preview Card */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
                  <h3 className="font-heading text-[17px] font-medium text-[#0b2545]">
                    Live Website Footer &amp; Contact Preview
                  </h3>
                  <span className="text-[12px] text-[#64748b]">Real-time preview</span>
                </div>
                <div className="bg-[var(--kroda-navy)] text-white rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                  <div>
                    <p className="font-semibold text-[var(--kroda-orange)] mb-1">Phones &amp; Emails</p>
                    <p>Phones: {[contactForm.phone1, contactForm.phone2].filter(Boolean).join(' / ') || '—'}</p>
                    <p>Business: {contactForm.email || '—'}</p>
                    <p>Careers: {contactForm.careersEmail || '—'}</p>
                    <p>Grievance: {contactForm.grievanceEmail || '—'}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--kroda-orange)] mb-1">Registered &amp; Admin Offices</p>
                    <p>Admin: {contactForm.adminOffice || '—'}</p>
                    <p className="mt-1">Registered: {contactForm.registeredOffice || '—'}</p>
                    <p className="mt-1 text-slate-300">CIN: {contactForm.cin || '—'}</p>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* TAB 2: Images & Hero Slides */}
          {activeTab === 'images' && (
            <form onSubmit={handleSaveImages} className="flex flex-col gap-6">
              {/* Top Action Bar */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                    Media &amp; Image Manager
                  </h2>
                  <p className="text-[13px] text-[#64748b]">
                    Upload images directly (stored in MongoDB) or paste URLs, then click Save All Images.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[var(--kroda-blue)] hover:opacity-95 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg text-[14px] font-medium cursor-pointer shadow-sm"
                >
                  <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save All Images'}
                </button>
              </div>

              {/* Multi-Image Hero Slider Card */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cbd5e1] pb-4">
                  <div>
                    <p className="font-heading text-[18px] font-medium text-[#0b2545]">
                      Home Hero Banner Slides ({(imageForm.heroBannerUrls || []).length})
                    </p>
                    <p className="text-[13px] text-[#64748b]">
                      Upload multiple pictures to automatically slide in the Home Hero section.
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 text-[13px] font-medium bg-[var(--kroda-navy)] hover:opacity-95 text-white px-4 py-2.5 rounded-lg cursor-pointer shadow-sm">
                    <Upload className="w-4 h-4 text-[var(--kroda-orange)]" />
                    <span>
                      {uploadingKey === 'heroBannerUrls' ? 'Uploading...' : 'Upload Hero Pictures'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => handleMultiHeroUpload(e.target.files)}
                    />
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={newHeroUrl}
                    onChange={(e) => setNewHeroUrl(e.target.value)}
                    placeholder="Or paste an image URL (https://... or /api/media/...)"
                    className="flex-1 border border-[#cbd5e1] rounded-lg bg-white px-3.5 py-2.5 text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={handleAddHeroUrl}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#f8fafc] border border-[#cbd5e1] hover:border-[#1b75bc] text-[#0b2545] font-medium px-4 py-2.5 text-[14px] rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Slide
                  </button>
                </div>

                {(imageForm.heroBannerUrls || []).length === 0 ? (
                  <div className="border border-dashed border-[#cbd5e1] rounded-lg p-6 text-center text-[13px] text-[#64748b]">
                    No hero slides added yet. Upload one or more pictures above to enable the auto-sliding hero banner.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(imageForm.heroBannerUrls || []).map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        className="bg-[#f8fafc] border border-[#cbd5e1] rounded-lg overflow-hidden flex flex-col"
                      >
                        <div className="relative h-36 bg-slate-200">
                          <img
                            src={url}
                            alt={`Hero Slide ${idx + 1}`}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute top-2 left-2 bg-[var(--kroda-navy)]/90 text-white text-[11px] font-semibold px-2 py-0.5 rounded">
                            Slide #{idx + 1}
                          </span>
                        </div>
                        <div className="p-2.5 flex items-center justify-between gap-2 bg-white border-t border-[#cbd5e1]">
                          <span className="text-[12px] text-[#64748b] truncate">{url}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveHeroSlide(idx)}
                            className="inline-flex items-center gap-1 text-[12px] font-medium text-red-600 hover:text-red-800 shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Core Brand & Page Slots */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Brand &amp; Core Page Images
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    { key: 'logoUrl', label: 'Website Logo (Header & Footer)' },
                    { key: 'aboutImageUrl', label: 'About Us — Company Overview Photo' },
                    { key: 'lifeAtKrodaImageUrl', label: 'Home — Life at Kroda Team Photo' },
                    { key: 'technologyImageUrl', label: 'Technology & Verification Platform Photo' },
                  ].map((slot) => (
                    <div
                      key={slot.key}
                      className="border border-[#cbd5e1] rounded-lg p-4 flex flex-col gap-3 bg-[#f8fafc]"
                    >
                      <p className="font-heading text-[15px] font-medium text-[#0b2545]">
                        {slot.label}
                      </p>
                      {imageForm[slot.key] ? (
                        <img
                          src={imageForm[slot.key]}
                          alt={slot.label}
                          className="h-32 w-full object-contain bg-white border border-[#cbd5e1] rounded p-2"
                        />
                      ) : (
                        <div className="h-32 w-full bg-white border border-dashed border-[#cbd5e1] rounded flex items-center justify-center text-[12px] text-[#64748b]">
                          No image uploaded yet
                        </div>
                      )}
                      <input
                        type="text"
                        value={imageForm[slot.key] || ''}
                        onChange={(e) => setImageForm({ ...imageForm, [slot.key]: e.target.value })}
                        placeholder="Image URL (e.g. /kroda-logo.png or https://...)"
                        className="w-full border border-[#cbd5e1] rounded-lg bg-white px-3 py-2 text-[13px]"
                      />
                      <label className="inline-flex items-center gap-2 text-[13px] font-medium bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3.5 py-2 rounded-lg w-fit cursor-pointer">
                        <Upload className="w-4 h-4 text-[#1b75bc]" />
                        <span>{uploadingKey === slot.key ? 'Uploading...' : 'Upload Image File'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e.target.files?.[0], slot.key, 'root')}
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Divisions 13.1 - 13.8 */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Service Division Showcase Images (13.1 – 13.8)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SERVICE_DIVISIONS.map((div) => {
                    const currentUrl = imageForm.divisionImages?.[div.slug] || '';
                    return (
                      <div
                        key={div.slug}
                        className="border border-[#cbd5e1] rounded-lg p-4 flex flex-col gap-2.5 bg-[#f8fafc]"
                      >
                        <p className="font-heading text-[14px] font-medium text-[#0b2545]">
                          {div.code} – {div.title}
                        </p>
                        {currentUrl && (
                          <img
                            src={currentUrl}
                            alt={div.title}
                            className="h-28 w-full object-cover border border-[#cbd5e1] rounded"
                          />
                        )}
                        <input
                          type="text"
                          value={currentUrl}
                          onChange={(e) =>
                            setImageForm((prev) => ({
                              ...prev,
                              divisionImages: { ...prev.divisionImages, [div.slug]: e.target.value },
                            }))
                          }
                          placeholder="Paste image URL or upload below"
                          className="w-full border border-[#cbd5e1] rounded-lg bg-white px-3 py-2 text-[13px]"
                        />
                        <label className="inline-flex items-center gap-2 text-[13px] font-medium bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-1.5 rounded-lg w-fit cursor-pointer">
                          <Upload className="w-4 h-4 text-[#1b75bc]" />
                          <span>{uploadingKey === div.slug ? 'Uploading...' : 'Upload Image'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e.target.files?.[0], div.slug, 'division')}
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Industries We Serve */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Industries We Serve Images (06)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {INDUSTRIES.map((ind) => {
                    const currentUrl = imageForm.industryImages?.[ind.id] || '';
                    return (
                      <div
                        key={ind.id}
                        className="border border-[#cbd5e1] rounded-lg p-4 flex flex-col gap-2.5 bg-[#f8fafc]"
                      >
                        <p className="font-heading text-[14px] font-medium text-[#0b2545]">
                          {ind.title}
                        </p>
                        {currentUrl && (
                          <img
                            src={currentUrl}
                            alt={ind.title}
                            className="h-28 w-full object-cover border border-[#cbd5e1] rounded"
                          />
                        )}
                        <input
                          type="text"
                          value={currentUrl}
                          onChange={(e) =>
                            setImageForm((prev) => ({
                              ...prev,
                              industryImages: { ...prev.industryImages, [ind.id]: e.target.value },
                            }))
                          }
                          placeholder="Paste image URL or upload below"
                          className="w-full border border-[#cbd5e1] rounded-lg bg-white px-3 py-2 text-[13px]"
                        />
                        <label className="inline-flex items-center gap-2 text-[13px] font-medium bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-1.5 rounded-lg w-fit cursor-pointer">
                          <Upload className="w-4 h-4 text-[#1b75bc]" />
                          <span>{uploadingKey === ind.id ? 'Uploading...' : 'Upload Image'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e.target.files?.[0], ind.id, 'industry')}
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            </form>
          )}

          {/* TAB 3: Submissions */}
          {activeTab === 'submissions' && (
            <div className="flex flex-col gap-6">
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
                      className={`text-left bg-white border rounded-xl p-4 shadow-sm transition-all cursor-pointer ${
                        active
                          ? 'border-[#1b75bc] ring-2 ring-[#1b75bc]/20'
                          : 'border-[#cbd5e1] hover:border-[#1b75bc]'
                      }`}
                    >
                      <p className="font-heading text-[26px] font-semibold text-[#0b2545]">
                        {card.count}
                      </p>
                      <p className="text-[13px] font-medium text-[#64748b] mt-0.5">{card.label}</p>
                    </button>
                  );
                })}
              </div>

              {/* Search & Filter Toolbar */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-4 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cbd5e1] pb-3">
                  <div className="flex flex-wrap items-center gap-2 text-[12px]">
                    <span className="font-semibold text-[#0b2545]">Queue Breakdown:</span>
                    <span className="px-2.5 py-0.5 rounded-full border bg-slate-100 text-slate-800 border-slate-300">
                      New: {statusCounts.new}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border bg-amber-50 text-amber-800 border-amber-300">
                      Pending: {statusCounts.pending}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border bg-sky-50 text-sky-800 border-sky-300">
                      Working: {statusCounts.working}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border bg-emerald-50 text-emerald-800 border-emerald-300">
                      Solved: {statusCounts.solved}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={fetchSubmissions}
                    disabled={refreshingSubs}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${refreshingSubs ? 'animate-spin' : ''}`} />
                    {refreshingSubs ? 'Refreshing...' : 'Refresh'}
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, email, phone, company, or message..."
                      className="w-full border border-[#cbd5e1] rounded-lg pl-10 pr-3.5 py-2 text-[14px]"
                    />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[13px] font-medium text-[#0b2545]">Status:</span>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="border border-[#cbd5e1] bg-white rounded-lg px-3 py-2 text-[13px]"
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
                      className={`px-3 py-1.5 text-[12px] font-medium rounded-lg border cursor-pointer transition-colors ${
                        subCategory === tab.id
                          ? 'bg-[var(--kroda-navy)] text-white border-[var(--kroda-navy)]'
                          : 'bg-[#f8fafc] text-[#222] border-[#cbd5e1] hover:border-[#1b75bc]'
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
                    <div
                      key={section.type}
                      className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-5"
                    >
                      <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3 mb-3">
                        <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">
                          {section.title}
                        </h3>
                        <span className="text-[12px] font-semibold bg-[#f2f5f9] border border-[#cbd5e1] text-[#0b2545] px-2.5 py-0.5 rounded-full">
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
                                    className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 border rounded-full ${badgeClasses}`}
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
                                    className="border border-[#cbd5e1] bg-white px-2.5 py-1.5 text-[13px] rounded-lg cursor-pointer"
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
            </div>
          )}

          {/* TAB 4: Operations & Directory */}
          {activeTab === 'operations' && (
            <div className="flex flex-col gap-6">
              {/* Pan-India & Workforce Metrics */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2.5 border-b border-[#cbd5e1] pb-3">
                  <Globe className="w-5 h-5 text-[#1b75bc]" />
                  <div>
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Kroda Operational Footprint
                    </h2>
                    <p className="text-[13px] text-[#64748b]">
                      Published capacity figures across Home, About, and Pan-India Network pages.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[...HOME_STATS, ...NETWORK_STATS].map((stat) => (
                    <div key={stat.label} className="bg-[#f8fafc] border border-[#cbd5e1] rounded-lg p-3.5">
                      <p className="font-heading text-[20px] font-semibold text-[#0b2545]">
                        {stat.value}
                      </p>
                      <p className="text-[12px] text-[#64748b] mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 8 Service Divisions Directory */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-[#1b75bc]" />
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Service Divisions &amp; Sub-Services ({SERVICE_DIVISIONS.length})
                    </h2>
                  </div>
                  <Link to="/our-services" className="text-[13px] text-[#1b75bc] hover:underline">
                    View All Services →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SERVICE_DIVISIONS.map((div) => (
                    <div key={div.slug} className="border border-[#cbd5e1] rounded-lg p-4 bg-[#f8fafc]">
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
                      <p className="text-[12px] text-[#64748b] mt-1">
                        {div.subServices.length} sub-services:{' '}
                        {div.subServices.map((s) => s.title).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Job Openings */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="w-5 h-5 text-[#1b75bc]" />
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Active Career Openings ({jobsList.length})
                    </h2>
                  </div>
                  <Link to="/careers" className="text-[13px] text-[#1b75bc] hover:underline">
                    View Careers Page →
                  </Link>
                </div>
                <div className="divide-y divide-[#cbd5e1]">
                  {jobsList.map((job) => (
                    <div key={job._id || job.title} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="font-medium text-[14px] text-[#0b2545]">{job.title}</p>
                        <p className="text-[12px] text-[#64748b]">
                          {job.department} • {job.location} • Exp: {job.experience}
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold bg-[#f2f5f9] border border-[#cbd5e1] text-[#1b75bc] px-2.5 py-1 rounded-full w-fit">
                        {job.employmentType}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership Roster */}
              <div className="bg-white border border-[#cbd5e1] rounded-xl shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
                  <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                    Leadership Roster ({LEADERSHIP.length})
                  </h2>
                  <Link to="/about/leadership" className="text-[13px] text-[#1b75bc] hover:underline">
                    View Leadership Page →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {LEADERSHIP.map((person) => (
                    <div key={person.name} className="border border-[#cbd5e1] rounded-lg p-3.5 bg-[#f8fafc]">
                      <p className="font-heading text-[14px] font-medium text-[#0b2545]">
                        {person.name}
                      </p>
                      <p className="text-[12px] text-[#1b75bc] font-medium">{person.role}</p>
                      <p className="text-[12px] text-[#64748b] mt-1">{person.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
