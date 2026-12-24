import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  Phone,
  Plus,
  Save,
  Trash2,
  Upload,
  Layers,
  Briefcase,
} from 'lucide-react';
import AdminShell from '../components/AdminShell';
import { useSite, parseApiResponse } from '../context/SiteContext';
import { apiUrl } from '../config/api';
import { SERVICE_DIVISIONS, INDUSTRIES, CLIENTS, LEADERSHIP } from '../data/krodaData';

export default function AdminManagePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const activeTab =
    tabParam === 'images' ? 'images' : tabParam === 'cards' ? 'cards' : 'contact';

  const { settings, adminToken, updateSiteSettings, uploadImageFile } = useSite();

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
    clientImages: {},
    leadershipImages: {},
  });
  const [newHeroUrl, setNewHeroUrl] = useState('');

  const [saveMessage, setSaveMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState('');

  const [customContent, setCustomContent] = useState({
    industries: [],
    technologies: [],
    clients: [],
  });
  const [newIndustry, setNewIndustry] = useState({
    title: '',
    summary: '',
    needs: '',
    imageUrl: '',
  });
  const [newTech, setNewTech] = useState({
    title: '',
    description: '',
    linkLabel: 'Learn more',
    linkTo: '/technology',
    imageUrl: '',
  });
  const [newClient, setNewClient] = useState({
    name: '',
    category: 'Verification & Risk',
    work: '',
    imageUrl: '',
  });
  const [jobsList, setJobsList] = useState([]);
  const [newJob, setNewJob] = useState({
    title: '',
    department: '',
    location: '',
    employmentType: 'Full-time',
    experience: '1-3 years',
    summary: '',
  });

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
      clientImages: settings.images.clientImages || {},
      leadershipImages: settings.images.leadershipImages || {},
    });
    setCustomContent({
      industries: Array.isArray(settings.customContent?.industries)
        ? settings.customContent.industries
        : [],
      technologies: Array.isArray(settings.customContent?.technologies)
        ? settings.customContent.technologies
        : [],
      clients: Array.isArray(settings.customContent?.clients)
        ? settings.customContent.clients
        : [],
    });
  }, [settings]);

  useEffect(() => {
    fetch(apiUrl('/api/careers/jobs'))
      .then((res) => res.json())
      .then((data) => setJobsList(data.jobs || []))
      .catch(() => {});
  }, []);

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
      } else if (group === 'client') {
        setImageForm((prev) => ({
          ...prev,
          clientImages: { ...prev.clientImages, [fieldKey]: url },
        }));
      } else if (group === 'leadership') {
        setImageForm((prev) => ({
          ...prev,
          leadershipImages: { ...prev.leadershipImages, [fieldKey]: url },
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

  async function saveCustomSection(nextCustomContent, successMsg) {
    setSaving(true);
    setSaveMessage({ type: '', text: '' });
    try {
      await updateSiteSettings({ customContent: nextCustomContent });
      setCustomContent(nextCustomContent);
      setSaveMessage({ type: 'success', text: successMsg });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleAddIndustry(e) {
    e.preventDefault();
    if (!newIndustry.title.trim()) return;
    const next = {
      ...customContent,
      industries: [
        ...customContent.industries,
        {
          id: `ind-${Date.now()}`,
          title: newIndustry.title.trim(),
          summary: newIndustry.summary.trim(),
          needs: newIndustry.needs.trim(),
          relevantDivisions: [],
          imageUrl: newIndustry.imageUrl.trim(),
        },
      ],
    };
    await saveCustomSection(next, 'New Industry card added.');
    setNewIndustry({ title: '', summary: '', needs: '', imageUrl: '' });
  }

  async function handleDeleteIndustry(id) {
    const next = {
      ...customContent,
      industries: customContent.industries.filter((i) => i.id !== id),
    };
    await saveCustomSection(next, 'Industry card removed.');
  }

  async function handleAddTech(e) {
    e.preventDefault();
    if (!newTech.title.trim()) return;
    const next = {
      ...customContent,
      technologies: [
        ...customContent.technologies,
        {
          id: `tech-${Date.now()}`,
          title: newTech.title.trim(),
          description: newTech.description.trim(),
          linkLabel: newTech.linkLabel.trim() || 'Learn more',
          linkTo: newTech.linkTo.trim() || '/technology',
          imageUrl: newTech.imageUrl.trim(),
        },
      ],
    };
    await saveCustomSection(next, 'New Technology card added.');
    setNewTech({ title: '', description: '', linkLabel: 'Learn more', linkTo: '/technology', imageUrl: '' });
  }

  async function handleDeleteTech(id) {
    const next = {
      ...customContent,
      technologies: customContent.technologies.filter((t) => t.id !== id),
    };
    await saveCustomSection(next, 'Technology card removed.');
  }

  async function handleAddClient(e) {
    e.preventDefault();
    if (!newClient.name.trim()) return;
    const next = {
      ...customContent,
      clients: [
        ...customContent.clients,
        {
          id: `client-${Date.now()}`,
          name: newClient.name.trim(),
          category: newClient.category.trim() || 'Enterprise',
          work: newClient.work.trim(),
          imageUrl: newClient.imageUrl.trim(),
        },
      ],
    };
    await saveCustomSection(next, 'New Client card added.');
    setNewClient({ name: '', category: 'Verification & Risk', work: '', imageUrl: '' });
  }

  async function handleDeleteClient(id) {
    const next = {
      ...customContent,
      clients: customContent.clients.filter((c) => c.id !== id),
    };
    await saveCustomSection(next, 'Client card removed.');
  }

  async function handleAddJob(e) {
    e.preventDefault();
    setSaving(true);
    setSaveMessage({ type: '', text: '' });
    try {
      const res = await fetch(apiUrl('/api/admin/jobs'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken,
        },
        body: JSON.stringify(newJob),
      });
      const data = await parseApiResponse(res);
      if (!res.ok) throw new Error(data.message || 'Failed to add job');
      setJobsList((prev) => [data.job, ...prev]);
      setNewJob({
        title: '',
        department: '',
        location: '',
        employmentType: 'Full-time',
        experience: '1-3 years',
        summary: '',
      });
      setSaveMessage({ type: 'success', text: 'New Career Job Opening published.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteJob(id) {
    setSaveMessage({ type: '', text: '' });
    try {
      const res = await fetch(apiUrl(`/api/admin/jobs/${id}`), {
        method: 'DELETE',
        headers: { 'x-admin-token': adminToken },
      });
      const data = await parseApiResponse(res);
      if (!res.ok) throw new Error(data.message || 'Failed to remove job');
      setJobsList((prev) => prev.filter((j) => j._id !== id));
      setSaveMessage({ type: 'success', text: 'Career Job Opening removed.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    }
  }

  return (
    <AdminShell
      breadcrumbLabel="Images & Contact Settings"
      title="Images & Contact Settings"
      subtitle="Update website logo, auto-sliding hero pictures, division/industry photos, and office contact details."
    >
      <div className="kroda-container py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-[#f2f5f9] border border-[#cbd5e1] p-4 flex flex-col gap-1 lg:sticky lg:top-24">
          <p className="font-heading text-[14px] font-medium text-[#0b2545] pb-2 mb-1 border-b border-[#cbd5e1]">
            Settings Sections
          </p>
          {[
            { id: 'contact', label: 'Contact & Offices', icon: Phone, desc: 'Phones, emails & addresses' },
            { id: 'images', label: 'Images & Hero Slides', icon: ImageIcon, desc: 'Logo, banners & divisions' },
            { id: 'cards', label: 'Add Cards & Jobs', icon: Layers, desc: 'Industries, Tech, Clients, Careers' },
          ].map((item) => {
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
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 border-l-2 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#f7941d] bg-white text-[#1b75bc]'
                    : 'border-transparent text-[#0b2545] hover:bg-white/60'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#1b75bc]' : 'text-[#0b2545]'}`} />
                <div className="truncate">
                  <p className="font-heading text-[15px] font-medium truncate">{item.label}</p>
                  <p className="text-[12px] text-[#64748b] truncate">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Right Content Area */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          {saveMessage.text && (
            <div
              className={`flex items-start gap-2.5 p-4 text-[14px] border ${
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
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-5">
                <div className="flex items-center gap-2.5 border-b border-[#cbd5e1] pb-3.5">
                  <Phone className="w-5 h-5 text-[#1b75bc]" />
                  <div>
                    <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                      Phones &amp; Official Emails
                    </h2>
                    <p className="text-[13px] text-[#64748b]">
                      Synced automatically across the Header, Footer, Contact Us, and Careers pages.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                      Primary Phone
                    </label>
                    <input
                      type="text"
                      value={contactForm.phone1}
                      onChange={(e) => setContactForm({ ...contactForm, phone1: e.target.value })}
                      className="w-full border border-[#cbd5e1] rounded-[4px] px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                      Secondary Phone
                    </label>
                    <input
                      type="text"
                      value={contactForm.phone2}
                      onChange={(e) => setContactForm({ ...contactForm, phone2: e.target.value })}
                      className="w-full border border-[#cbd5e1] rounded-[4px] px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                      Business Email
                    </label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full border border-[#cbd5e1] rounded-[4px] px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                      Careers Email
                    </label>
                    <input
                      type="email"
                      value={contactForm.careersEmail}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, careersEmail: e.target.value })
                      }
                      className="w-full border border-[#cbd5e1] rounded-[4px] px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                      Grievance Email
                    </label>
                    <input
                      type="email"
                      value={contactForm.grievanceEmail}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, grievanceEmail: e.target.value })
                      }
                      className="w-full border border-[#cbd5e1] rounded-[4px] px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                      CIN Number
                    </label>
                    <input
                      type="text"
                      value={contactForm.cin}
                      onChange={(e) => setContactForm({ ...contactForm, cin: e.target.value })}
                      className="w-full border border-[#cbd5e1] rounded-[4px] px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2.5 border-b border-[#cbd5e1] pb-3.5">
                  <Building2 className="w-5 h-5 text-[#1b75bc]" />
                  <div>
                    <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                      Office Locations
                    </h2>
                    <p className="text-[13px] text-[#64748b]">
                      Displayed in the site footer and Contact Us page.
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                    Administration Office Address
                  </label>
                  <input
                    type="text"
                    value={contactForm.adminOffice}
                    onChange={(e) => setContactForm({ ...contactForm, adminOffice: e.target.value })}
                    className="w-full border border-[#cbd5e1] rounded-[4px] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1.5">
                    Registered Office Address
                  </label>
                  <input
                    type="text"
                    value={contactForm.registeredOffice}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, registeredOffice: e.target.value })
                    }
                    className="w-full border border-[#cbd5e1] rounded-[4px] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 bg-[var(--kroda-blue)] hover:opacity-95 disabled:opacity-60 text-white px-6 py-3 rounded-[4px] text-[15px] font-medium cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Contact Details'}
                  </button>
                </div>
              </div>

              {/* Live Contact Preview Card */}
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
                  <h3 className="font-heading text-[18px] font-medium text-[#0b2545]">
                    Live Website Footer &amp; Contact Preview
                  </h3>
                  <span className="text-[12px] text-[#64748b]">Real-time preview</span>
                </div>
                <div className="bg-[var(--kroda-navy)] text-white p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                  <div>
                    <p className="font-medium text-[var(--kroda-orange)] mb-1">Phones &amp; Emails</p>
                    <p>Phones: {[contactForm.phone1, contactForm.phone2].filter(Boolean).join(' / ') || '—'}</p>
                    <p>Business: {contactForm.email || '—'}</p>
                    <p>Careers: {contactForm.careersEmail || '—'}</p>
                    <p>Grievance: {contactForm.grievanceEmail || '—'}</p>
                  </div>
                  <div>
                    <p className="font-medium text-[var(--kroda-orange)] mb-1">Registered &amp; Admin Offices</p>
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
              <div className="bg-white border border-[#cbd5e1] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-heading text-[22px] font-medium text-[#0b2545]">
                    Media &amp; Image Manager
                  </h2>
                  <p className="text-[14px] text-[#64748b]">
                    Upload images directly (stored in MongoDB) or paste URLs, then click Save All Images.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[var(--kroda-blue)] hover:opacity-95 disabled:opacity-60 text-white px-5 py-2.5 rounded-[4px] text-[14px] font-medium cursor-pointer"
                >
                  <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save All Images'}
                </button>
              </div>

              {/* Multi-Image Hero Slider Card */}
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cbd5e1] pb-4">
                  <div>
                    <p className="font-heading text-[18px] font-medium text-[#0b2545]">
                      Home Hero Banner Slides ({(imageForm.heroBannerUrls || []).length})
                    </p>
                    <p className="text-[13px] text-[#64748b]">
                      Upload multiple pictures to automatically slide in the Home Hero section.
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 text-[13px] font-medium bg-[var(--kroda-navy)] hover:opacity-95 text-white px-4 py-2.5 rounded-[4px] cursor-pointer">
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
                    className="flex-1 border border-[#cbd5e1] rounded-[4px] bg-white px-3.5 py-2.5 text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={handleAddHeroUrl}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#f2f5f9] border border-[#cbd5e1] hover:border-[#1b75bc] text-[#0b2545] font-medium px-4 py-2.5 text-[14px] rounded-[4px] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Slide
                  </button>
                </div>

                {(imageForm.heroBannerUrls || []).length === 0 ? (
                  <div className="border border-dashed border-[#cbd5e1] p-6 text-center text-[13px] text-[#64748b]">
                    No hero slides added yet. Upload one or more pictures above to enable the auto-sliding hero banner.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(imageForm.heroBannerUrls || []).map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        className="bg-[#f2f5f9] border border-[#cbd5e1] overflow-hidden flex flex-col"
                      >
                        <div className="relative h-36 bg-slate-200">
                          <img
                            src={url}
                            alt={`Hero Slide ${idx + 1}`}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute top-2 left-2 bg-[var(--kroda-navy)]/90 text-white text-[11px] font-medium px-2 py-0.5">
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
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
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
                      className="border border-[#cbd5e1] p-4 flex flex-col gap-3 bg-[#f2f5f9]"
                    >
                      <p className="font-heading text-[15px] font-medium text-[#0b2545]">
                        {slot.label}
                      </p>
                      {imageForm[slot.key] ? (
                        <img
                          src={imageForm[slot.key]}
                          alt={slot.label}
                          className="h-32 w-full object-contain bg-white border border-[#cbd5e1] p-2"
                        />
                      ) : (
                        <div className="h-32 w-full bg-white border border-dashed border-[#cbd5e1] flex items-center justify-center text-[12px] text-[#64748b]">
                          No image uploaded yet
                        </div>
                      )}
                      <input
                        type="text"
                        value={imageForm[slot.key] || ''}
                        onChange={(e) => setImageForm({ ...imageForm, [slot.key]: e.target.value })}
                        placeholder="Image URL (e.g. /kroda-logo.png or https://...)"
                        className="w-full border border-[#cbd5e1] rounded-[4px] bg-white px-3 py-2 text-[13px]"
                      />
                      <label className="inline-flex items-center gap-2 text-[13px] font-medium bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3.5 py-2 rounded-[4px] w-fit cursor-pointer">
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
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Service Division Showcase Images (13.1 – 13.8)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SERVICE_DIVISIONS.map((div) => {
                    const currentUrl = imageForm.divisionImages?.[div.slug] || '';
                    return (
                      <div
                        key={div.slug}
                        className="border border-[#cbd5e1] p-4 flex flex-col gap-2.5 bg-[#f2f5f9]"
                      >
                        <p className="font-heading text-[15px] font-medium text-[#0b2545]">
                          {div.code} – {div.title}
                        </p>
                        {currentUrl && (
                          <img
                            src={currentUrl}
                            alt={div.title}
                            className="h-28 w-full object-cover border border-[#cbd5e1]"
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
                          className="w-full border border-[#cbd5e1] rounded-[4px] bg-white px-3 py-2 text-[13px]"
                        />
                        <label className="inline-flex items-center gap-2 text-[13px] font-medium bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-1.5 rounded-[4px] w-fit cursor-pointer">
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
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Industries We Serve Images (06)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {INDUSTRIES.map((ind) => {
                    const currentUrl = imageForm.industryImages?.[ind.id] || '';
                    return (
                      <div
                        key={ind.id}
                        className="border border-[#cbd5e1] p-4 flex flex-col gap-2.5 bg-[#f2f5f9]"
                      >
                        <p className="font-heading text-[15px] font-medium text-[#0b2545]">
                          {ind.title}
                        </p>
                        {currentUrl && (
                          <img
                            src={currentUrl}
                            alt={ind.title}
                            className="h-28 w-full object-cover border border-[#cbd5e1]"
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
                          className="w-full border border-[#cbd5e1] rounded-[4px] bg-white px-3 py-2 text-[13px]"
                        />
                        <label className="inline-flex items-center gap-2 text-[13px] font-medium bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-1.5 rounded-[4px] w-fit cursor-pointer">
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

              {/* Client Logos / Card Icons */}
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Our Clients Logos / Card Images (09)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {CLIENTS.map((client) => {
                    const currentUrl = imageForm.clientImages?.[client.name] || '';
                    return (
                      <div
                        key={client.name}
                        className="border border-[#cbd5e1] p-4 flex flex-col gap-2.5 bg-[#f2f5f9]"
                      >
                        <p className="font-heading text-[15px] font-medium text-[#0b2545]">
                          {client.name}
                        </p>
                        {currentUrl && (
                          <img
                            src={currentUrl}
                            alt={client.name}
                            className="h-20 w-full object-contain bg-white border border-[#cbd5e1] p-1.5"
                          />
                        )}
                        <input
                          type="text"
                          value={currentUrl}
                          onChange={(e) =>
                            setImageForm((prev) => ({
                              ...prev,
                              clientImages: { ...prev.clientImages, [client.name]: e.target.value },
                            }))
                          }
                          placeholder="Logo URL or upload"
                          className="w-full border border-[#cbd5e1] rounded-[4px] bg-white px-3 py-1.5 text-[13px]"
                        />
                        <label className="inline-flex items-center gap-2 text-[12px] font-medium bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-1.5 rounded-[4px] w-fit cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                          <span>{uploadingKey === client.name ? 'Uploading...' : 'Upload Logo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e.target.files?.[0], client.name, 'client')}
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Leadership Portraits */}
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Leadership Team Photos
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {LEADERSHIP.map((person) => {
                    const currentUrl = imageForm.leadershipImages?.[person.name] || '';
                    return (
                      <div
                        key={person.name}
                        className="border border-[#cbd5e1] p-4 flex flex-col gap-2.5 bg-[#f2f5f9]"
                      >
                        <p className="font-heading text-[15px] font-medium text-[#0b2545]">
                          {person.name}
                        </p>
                        <p className="text-[12px] text-[#64748b] -mt-1.5">{person.role}</p>
                        {currentUrl && (
                          <img
                            src={currentUrl}
                            alt={person.name}
                            className="h-28 w-full object-cover border border-[#cbd5e1]"
                          />
                        )}
                        <input
                          type="text"
                          value={currentUrl}
                          onChange={(e) =>
                            setImageForm((prev) => ({
                              ...prev,
                              leadershipImages: {
                                ...prev.leadershipImages,
                                [person.name]: e.target.value,
                              },
                            }))
                          }
                          placeholder="Photo URL or upload"
                          className="w-full border border-[#cbd5e1] rounded-[4px] bg-white px-3 py-1.5 text-[13px]"
                        />
                        <label className="inline-flex items-center gap-2 text-[12px] font-medium bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-1.5 rounded-[4px] w-fit cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                          <span>{uploadingKey === person.name ? 'Uploading...' : 'Upload Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e.target.files?.[0], person.name, 'leadership')
                            }
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            </form>
          )}

          {/* TAB 3: Add Cards & Jobs (Industries, Technology, Clients, Careers) */}
          {activeTab === 'cards' && (
            <div className="flex flex-col gap-6">
              {/* 1. Add Industry Card */}
              <form onSubmit={handleAddIndustry} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <h2 className="font-heading text-[19px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Industries We Serve — Add Card ({customContent.industries.length} custom)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={newIndustry.title}
                    onChange={(e) => setNewIndustry({ ...newIndustry, title: e.target.value })}
                    placeholder="Industry Title *"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <input
                    type="text"
                    value={newIndustry.summary}
                    onChange={(e) => setNewIndustry({ ...newIndustry, summary: e.target.value })}
                    placeholder="Short Summary (e.g. Logistics & Cold Chain)"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                </div>
                <input
                  type="text"
                  value={newIndustry.needs}
                  onChange={(e) => setNewIndustry({ ...newIndustry, needs: e.target.value })}
                  placeholder="Typical Needs / Services"
                  className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={newIndustry.imageUrl}
                    onChange={(e) => setNewIndustry({ ...newIndustry, imageUrl: e.target.value })}
                    placeholder="Optional Image URL"
                    className="flex-1 min-w-[200px] border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Industry
                  </button>
                </div>
                {customContent.industries.length > 0 && (
                  <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                    {customContent.industries.map((ind) => (
                      <div key={ind.id} className="py-2.5 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-[14px] text-[#0b2545]">{ind.title}</p>
                          <p className="text-[12px] text-[#64748b]">{ind.summary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteIndustry(ind.id)}
                          className="text-[12px] text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </form>

              {/* 2. Add Technology Card */}
              <form onSubmit={handleAddTech} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <h2 className="font-heading text-[19px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Technology &amp; Platforms — Add Card ({customContent.technologies.length} custom)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={newTech.title}
                    onChange={(e) => setNewTech({ ...newTech, title: e.target.value })}
                    placeholder="Technology Title *"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <input
                    type="text"
                    value={newTech.linkTo}
                    onChange={(e) => setNewTech({ ...newTech, linkTo: e.target.value })}
                    placeholder="Link Path (e.g. /request-a-quote)"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={newTech.description}
                  onChange={(e) => setNewTech({ ...newTech, description: e.target.value })}
                  placeholder="Description *"
                  className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={newTech.imageUrl}
                    onChange={(e) => setNewTech({ ...newTech, imageUrl: e.target.value })}
                    placeholder="Optional Icon/Image URL"
                    className="flex-1 min-w-[200px] border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Technology
                  </button>
                </div>
                {customContent.technologies.length > 0 && (
                  <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                    {customContent.technologies.map((tech) => (
                      <div key={tech.id} className="py-2.5 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-[14px] text-[#0b2545]">{tech.title}</p>
                          <p className="text-[12px] text-[#64748b]">{tech.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteTech(tech.id)}
                          className="text-[12px] text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </form>

              {/* 3. Add Client Card */}
              <form onSubmit={handleAddClient} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <h2 className="font-heading text-[19px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                  Our Clients — Add Card ({customContent.clients.length} custom)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={newClient.name}
                    onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                    placeholder="Client Name *"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <input
                    type="text"
                    value={newClient.category}
                    onChange={(e) => setNewClient({ ...newClient, category: e.target.value })}
                    placeholder="Category (e.g. Verification & Risk)"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={newClient.work}
                  onChange={(e) => setNewClient({ ...newClient, work: e.target.value })}
                  placeholder="Work Summary *"
                  className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={newClient.imageUrl}
                    onChange={(e) => setNewClient({ ...newClient, imageUrl: e.target.value })}
                    placeholder="Optional Logo URL"
                    className="flex-1 min-w-[200px] border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Client
                  </button>
                </div>
                {customContent.clients.length > 0 && (
                  <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                    {customContent.clients.map((cl) => (
                      <div key={cl.id} className="py-2.5 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-[14px] text-[#0b2545]">
                            {cl.name} <span className="text-[#64748b]">({cl.category})</span>
                          </p>
                          <p className="text-[12px] text-[#64748b]">{cl.work}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteClient(cl.id)}
                          className="text-[12px] text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </form>

              {/* 4. Add Career Job Opening */}
              <form onSubmit={handleAddJob} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b border-[#cbd5e1] pb-3">
                  <Briefcase className="w-5 h-5 text-[#1b75bc]" />
                  <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                    Careers — Add Job Opening ({jobsList.length} active)
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={newJob.title}
                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                    placeholder="Job Title *"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <input
                    type="text"
                    required
                    value={newJob.department}
                    onChange={(e) => setNewJob({ ...newJob, department: e.target.value })}
                    placeholder="Department *"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <input
                    type="text"
                    required
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    placeholder="Location *"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newJob.employmentType}
                      onChange={(e) => setNewJob({ ...newJob, employmentType: e.target.value })}
                      placeholder="Full-time"
                      className="border border-[#cbd5e1] rounded-[4px] px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      value={newJob.experience}
                      onChange={(e) => setNewJob({ ...newJob, experience: e.target.value })}
                      placeholder="1-3 years"
                      className="border border-[#cbd5e1] rounded-[4px] px-3 py-2 text-[14px]"
                    />
                  </div>
                </div>
                <textarea
                  rows={2}
                  required
                  value={newJob.summary}
                  onChange={(e) => setNewJob({ ...newJob, summary: e.target.value })}
                  placeholder="Role Summary *"
                  className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                />
                <div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Publish Job Opening
                  </button>
                </div>
                {jobsList.length > 0 && (
                  <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                    {jobsList.map((job) => (
                      <div key={job._id} className="py-2.5 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-[14px] text-[#0b2545]">{job.title}</p>
                          <p className="text-[12px] text-[#64748b]">
                            {job.department} • {job.location} • {job.employmentType}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteJob(job._id)}
                          className="text-[12px] text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
