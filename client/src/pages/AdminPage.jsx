import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Lock, LogOut, Image as ImageIcon, Phone, Inbox, Upload, Save } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { useSite } from '../context/SiteContext';
import { SERVICE_DIVISIONS } from '../data/krodaData';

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
    aboutImageUrl: '',
    lifeAtKrodaImageUrl: '',
    divisionImages: {},
  });

  const [saveMessage, setSaveMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState('');

  const [submissions, setSubmissions] = useState({
    enquiries: [],
    applications: [],
    fraudReports: [],
    grievances: [],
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
      aboutImageUrl: settings.images.aboutImageUrl || '',
      lifeAtKrodaImageUrl: settings.images.lifeAtKrodaImageUrl || '',
      divisionImages: settings.images.divisionImages || {},
    });
  }, [settings]);

  useEffect(() => {
    if (isAdmin && activeTab === 'submissions' && adminToken) {
      fetch('/api/admin/submissions', {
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
    }
  }, [isAdmin, activeTab, adminToken]);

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

  async function handleFileUpload(file, fieldKey, isDivision = false) {
    if (!file) return;
    setUploadingKey(fieldKey);
    setSaveMessage({ type: '', text: '' });
    try {
      const url = await uploadImageFile(file);
      if (isDivision) {
        setImageForm((prev) => ({
          ...prev,
          divisionImages: { ...prev.divisionImages, [fieldKey]: url },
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

  if (!isAdmin) {
    return (
      <div>
        <PageBanner
          breadcrumbs={[{ label: 'Admin Panel' }]}
          title="Admin Login"
          subtitle="Sign in as an administrator to edit website images, contact details, and view submissions."
        />
        <section className="bg-white">
          <div className="kroda-container py-12 max-w-md">
            <form onSubmit={handleLogin} className="border border-[#cbd5e1] p-6 sm:p-8 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-[#0b2545]">
                <Lock className="w-5 h-5 text-[#1b75bc]" />
                <h2 className="font-heading text-[20px] font-medium">Administrator Access</h2>
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">
                  Admin Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
                <p className="text-[12px] text-[#64748b] mt-1">
                  Default local password: <code>kroda@admin2026</code>
                </p>
              </div>
              {loginError && (
                <div className="p-3 text-[14px] bg-red-50 border border-red-300 text-red-900">
                  {loginError}
                </div>
              )}
              <button
                type="submit"
                disabled={loggingIn}
                className="bg-[#1b75bc] hover:bg-[#145d96] text-white px-5 py-3 rounded-[4px] text-[15px] cursor-pointer"
              >
                {loggingIn ? 'Signing in...' : 'Sign In as Admin'}
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageBanner
        breadcrumbs={[{ label: 'Admin Panel' }]}
        title="Kroda Admin Panel"
        subtitle="Manage live website images, office contact details, and customer submissions."
      />

      <section className="bg-white">
        <div className="kroda-container py-10 flex flex-col gap-6">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cbd5e1] pb-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSaveMessage({ type: '', text: '' });
                  setSearchParams({ tab: 'contact' });
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-[14px] rounded-[4px] border cursor-pointer ${
                  activeTab === 'contact'
                    ? 'bg-[#0b2545] text-white border-[#0b2545]'
                    : 'bg-white text-[#0b2545] border-[#cbd5e1]'
                }`}
              >
                <Phone className="w-4 h-4" /> Edit Contact Details
              </button>
              <button
                type="button"
                onClick={() => {
                  setSaveMessage({ type: '', text: '' });
                  setSearchParams({ tab: 'images' });
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-[14px] rounded-[4px] border cursor-pointer ${
                  activeTab === 'images'
                    ? 'bg-[#0b2545] text-white border-[#0b2545]'
                    : 'bg-white text-[#0b2545] border-[#cbd5e1]'
                }`}
              >
                <ImageIcon className="w-4 h-4" /> Edit Website Images
              </button>
              <button
                type="button"
                onClick={() => {
                  setSaveMessage({ type: '', text: '' });
                  setSearchParams({ tab: 'submissions' });
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-[14px] rounded-[4px] border cursor-pointer ${
                  activeTab === 'submissions'
                    ? 'bg-[#0b2545] text-white border-[#0b2545]'
                    : 'bg-white text-[#0b2545] border-[#cbd5e1]'
                }`}
              >
                <Inbox className="w-4 h-4" /> View Submissions
              </button>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/" className="text-[14px] text-[#1b75bc] hover:underline">
                View Live Site →
              </Link>
              <button
                type="button"
                onClick={logoutAdmin}
                className="inline-flex items-center gap-1.5 text-[14px] border border-[#cbd5e1] px-3.5 py-2 rounded-[4px] text-[#222] hover:border-red-400 hover:text-red-700 cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>

          {saveMessage.text && (
            <div
              className={`p-3.5 text-[14px] border ${
                saveMessage.type === 'success'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-red-50 border-red-300 text-red-900'
              }`}
            >
              {saveMessage.text}
            </div>
          )}

          {/* Tab 1: Edit Contact */}
          {activeTab === 'contact' && (
            <form onSubmit={handleSaveContact} className="border border-[#cbd5e1] p-6 flex flex-col gap-4 max-w-4xl">
              <h2 className="font-heading text-[22px] font-medium text-[#0b2545]">
                Contact &amp; Office Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Primary Phone</label>
                  <input
                    type="text"
                    value={contactForm.phone1}
                    onChange={(e) => setContactForm({ ...contactForm, phone1: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Secondary Phone</label>
                  <input
                    type="text"
                    value={contactForm.phone2}
                    onChange={(e) => setContactForm({ ...contactForm, phone2: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Business Email</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Careers Email</label>
                  <input
                    type="email"
                    value={contactForm.careersEmail}
                    onChange={(e) => setContactForm({ ...contactForm, careersEmail: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Grievance Email</label>
                  <input
                    type="email"
                    value={contactForm.grievanceEmail}
                    onChange={(e) => setContactForm({ ...contactForm, grievanceEmail: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#0b2545] mb-1">CIN Number</label>
                  <input
                    type="text"
                    value={contactForm.cin}
                    onChange={(e) => setContactForm({ ...contactForm, cin: e.target.value })}
                    className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Administration Office Address</label>
                <input
                  type="text"
                  value={contactForm.adminOffice}
                  onChange={(e) => setContactForm({ ...contactForm, adminOffice: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#0b2545] mb-1">Registered Office Address</label>
                <input
                  type="text"
                  value={contactForm.registeredOffice}
                  onChange={(e) => setContactForm({ ...contactForm, registeredOffice: e.target.value })}
                  className="w-full border border-[#cbd5e1] px-3.5 py-2.5 text-[15px]"
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#1b75bc] hover:bg-[#145d96] text-white px-6 py-3 rounded-[4px] text-[15px] cursor-pointer"
                >
                  <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Contact Details'}
                </button>
              </div>
            </form>
          )}

          {/* Tab 2: Edit Images */}
          {activeTab === 'images' && (
            <form onSubmit={handleSaveImages} className="border border-[#cbd5e1] p-6 flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-heading text-[22px] font-medium text-[#0b2545]">
                    Website Images &amp; Logo
                  </h2>
                  <p className="text-[14px] text-[#64748b]">
                    Upload an image from your computer or paste an image URL, then click Save All Images.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#1b75bc] hover:bg-[#145d96] text-white px-5 py-2.5 rounded-[4px] text-[14px] cursor-pointer"
                >
                  <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save All Images'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { key: 'logoUrl', label: 'Website Logo (Header & Footer)' },
                  { key: 'heroBannerUrl', label: 'Home Hero Banner Background' },
                  { key: 'aboutImageUrl', label: 'About Us — Company Overview Photo' },
                  { key: 'lifeAtKrodaImageUrl', label: 'Home — Life at Kroda Team Photo' },
                ].map((slot) => (
                  <div key={slot.key} className="border border-[#cbd5e1] p-4 flex flex-col gap-3 bg-[#f2f5f9]">
                    <p className="font-heading text-[16px] font-medium text-[#0b2545]">{slot.label}</p>
                    {imageForm[slot.key] && (
                      <img
                        src={imageForm[slot.key]}
                        alt={slot.label}
                        className="h-32 w-full object-contain bg-white border border-[#cbd5e1] p-2"
                      />
                    )}
                    <input
                      type="text"
                      value={imageForm[slot.key] || ''}
                      onChange={(e) => setImageForm({ ...imageForm, [slot.key]: e.target.value })}
                      placeholder="Image URL (e.g. /kroda-logo.png or https://...)"
                      className="w-full border border-[#cbd5e1] bg-white px-3 py-2 text-[14px]"
                    />
                    <label className="inline-flex items-center gap-2 text-[13px] bg-white border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-2 w-fit cursor-pointer">
                      <Upload className="w-4 h-4 text-[#1b75bc]" />
                      <span>{uploadingKey === slot.key ? 'Uploading...' : 'Upload Image File'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e.target.files?.[0], slot.key, false)}
                      />
                    </label>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#cbd5e1] pt-6">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] mb-4">
                  Service Division Showcase Images (13.1 – 13.8)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SERVICE_DIVISIONS.map((div) => {
                    const currentUrl = imageForm.divisionImages?.[div.slug] || '';
                    return (
                      <div key={div.slug} className="border border-[#cbd5e1] p-4 flex flex-col gap-2.5">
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
                          className="w-full border border-[#cbd5e1] px-3 py-2 text-[14px]"
                        />
                        <label className="inline-flex items-center gap-2 text-[13px] bg-[#f2f5f9] border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-1.5 w-fit cursor-pointer">
                          <Upload className="w-4 h-4 text-[#1b75bc]" />
                          <span>{uploadingKey === div.slug ? 'Uploading...' : 'Upload Image'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e.target.files?.[0], div.slug, true)}
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            </form>
          )}

          {/* Tab 3: Submissions */}
          {activeTab === 'submissions' && (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="border border-[#cbd5e1] p-4">
                  <p className="font-heading text-[22px] text-[#0b2545]">{submissions.enquiries.length}</p>
                  <p className="text-[14px] text-[#64748b]">Enquiries &amp; Quotes</p>
                </div>
                <div className="border border-[#cbd5e1] p-4">
                  <p className="font-heading text-[22px] text-[#0b2545]">{submissions.applications.length}</p>
                  <p className="text-[14px] text-[#64748b]">Career Applications</p>
                </div>
                <div className="border border-[#cbd5e1] p-4">
                  <p className="font-heading text-[22px] text-[#0b2545]">{submissions.fraudReports.length}</p>
                  <p className="text-[14px] text-[#64748b]">Fraud Reports</p>
                </div>
                <div className="border border-[#cbd5e1] p-4">
                  <p className="font-heading text-[22px] text-[#0b2545]">{submissions.grievances.length}</p>
                  <p className="text-[14px] text-[#64748b]">Grievances</p>
                </div>
              </div>

              <div className="border border-[#cbd5e1] p-5">
                <h3 className="font-heading text-[18px] font-medium text-[#0b2545] mb-3">
                  Recent Business Enquiries &amp; Quote Requests
                </h3>
                {submissions.enquiries.length === 0 ? (
                  <p className="text-[14px] text-[#64748b]">No enquiries submitted yet.</p>
                ) : (
                  <div className="divide-y divide-[#cbd5e1]">
                    {submissions.enquiries.map((item) => (
                      <div key={item._id} className="py-3 text-[14px]">
                        <p className="font-medium text-[#0b2545]">
                          {item.name} ({item.company || 'Individual'}) — {item.serviceDivision}
                        </p>
                        <p className="text-[#64748b]">
                          {item.email} • {item.phone}
                        </p>
                        <p className="text-[#222] mt-1">{item.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
