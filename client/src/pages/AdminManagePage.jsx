import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  Inbox,
  Phone,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Upload,
  Layers,
  Briefcase,
} from 'lucide-react';
import AdminShell from '../components/AdminShell';
import AnimatedCounter from '../components/AnimatedCounter';
import { useSite, parseApiResponse } from '../context/SiteContext';
import { apiUrl } from '../config/api';
import {
  SERVICE_DIVISIONS,
  INDUSTRIES,
  CLIENTS,
  LEADERSHIP,
  BUILTIN_TECHNOLOGIES,
} from '../data/krodaData';

const STATUS_STYLES = {
  new: 'bg-slate-100 text-slate-800 border-slate-300',
  pending: 'bg-amber-50 text-amber-800 border-amber-300',
  working: 'bg-sky-50 text-sky-800 border-sky-300',
  solved: 'bg-emerald-50 text-emerald-800 border-emerald-300',
};

export default function AdminManagePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const activeTab =
    tabParam === 'images'
      ? 'images'
      : tabParam === 'cards'
        ? 'cards'
        : tabParam === 'submissions'
          ? 'submissions'
          : 'contact';

  const sectionParam = searchParams.get('section');
  const activeCardSection = ['industries', 'technology', 'clients', 'careers', 'leadership'].includes(
    sectionParam
  )
    ? sectionParam
    : 'industries';
  const activeImageSection = ['hero', 'brand', 'about', 'divisions', 'industries-tech'].includes(
    sectionParam
  )
    ? sectionParam
    : 'hero';

  const { settings, isAdmin, adminToken, updateSiteSettings, uploadImageFile } = useSite();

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
    technologyImages: {},
  });
  const [newHeroUrl, setNewHeroUrl] = useState('');

  const [saveMessage, setSaveMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState('');
  const [activeBrandGroup, setActiveBrandGroup] = useState('home-brand');
  const [openDivisionSlug, setOpenDivisionSlug] = useState('');

  const [customContent, setCustomContent] = useState({
    hiddenBuiltins: { industries: [], technologies: [], clients: [], leadership: [] },
    industries: [],
    technologies: [],
    clients: [],
    leadership: [],
    industryServices: {},
  });
  const [newIndustryServices, setNewIndustryServices] = useState({});
  const [newLeadership, setNewLeadership] = useState({
    name: '',
    role: '',
    focus: '',
    imageUrl: '',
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
      aboutHeroImageUrl: settings.images.aboutHeroImageUrl || '',
      aboutImageUrl: settings.images.aboutImageUrl || '',
      missionHeroImageUrl: settings.images.missionHeroImageUrl || '',
      valuesHeroImageUrl: settings.images.valuesHeroImageUrl || '',
      whyChooseUsHeroImageUrl: settings.images.whyChooseUsHeroImageUrl || '',
      approachHeroImageUrl: settings.images.approachHeroImageUrl || '',
      leadershipHeroImageUrl: settings.images.leadershipHeroImageUrl || '',
      networkHeroImageUrl: settings.images.networkHeroImageUrl || '',
      servicesHeroImageUrl: settings.images.servicesHeroImageUrl || '',
      industriesHeroImageUrl: settings.images.industriesHeroImageUrl || '',
      lifeAtKrodaImageUrl: settings.images.lifeAtKrodaImageUrl || '',
      technologyHeroImageUrl: settings.images.technologyHeroImageUrl || '',
      technologyImageUrl: settings.images.technologyImageUrl || '',
      divisionHeroImages: settings.images.divisionHeroImages || {},
      divisionImages: settings.images.divisionImages || {},
      industryImages: settings.images.industryImages || {},
      clientImages: settings.images.clientImages || {},
      leadershipImages: settings.images.leadershipImages || {},
      technologyImages: settings.images.technologyImages || {},
    });
    setCustomContent({
      hiddenBuiltins: {
        industries: Array.isArray(settings.customContent?.hiddenBuiltins?.industries)
          ? settings.customContent.hiddenBuiltins.industries
          : [],
        technologies: Array.isArray(settings.customContent?.hiddenBuiltins?.technologies)
          ? settings.customContent.hiddenBuiltins.technologies
          : [],
        clients: Array.isArray(settings.customContent?.hiddenBuiltins?.clients)
          ? settings.customContent.hiddenBuiltins.clients
          : [],
        leadership: Array.isArray(settings.customContent?.hiddenBuiltins?.leadership)
          ? settings.customContent.hiddenBuiltins.leadership
          : [],
      },
      industries: Array.isArray(settings.customContent?.industries)
        ? settings.customContent.industries
        : [],
      technologies: Array.isArray(settings.customContent?.technologies)
        ? settings.customContent.technologies
        : [],
      clients: Array.isArray(settings.customContent?.clients)
        ? settings.customContent.clients
        : [],
      leadership: Array.isArray(settings.customContent?.leadership)
        ? settings.customContent.leadership
        : [],
      industryServices:
        settings.customContent?.industryServices && typeof settings.customContent.industryServices === 'object'
          ? settings.customContent.industryServices
          : {},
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
      .catch(() => { })
      .finally(() => setRefreshingSubs(false));
  }

  useEffect(() => {
    fetch(apiUrl('/api/careers/jobs'))
      .then((res) => res.json())
      .then((data) => setJobsList(data.jobs || []))
      .catch(() => { });
  }, []);

  useEffect(() => {
    if (isAdmin && adminToken) {
      fetchSubmissions();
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

  async function handleFileUpload(file, fieldKey, group = 'root') {
    if (!file) return;
    setUploadingKey(group === 'divisionHero' ? `div-hero-${fieldKey}` : fieldKey);
    setSaveMessage({ type: '', text: '' });
    try {
      const url = await uploadImageFile(file);
      let nextImages = { ...imageForm };
      if (group === 'divisionHero') {
        nextImages = {
          ...imageForm,
          divisionHeroImages: { ...(imageForm.divisionHeroImages || {}), [fieldKey]: url },
        };
      } else if (group === 'division') {
        nextImages = {
          ...imageForm,
          divisionImages: { ...imageForm.divisionImages, [fieldKey]: url },
        };
      } else {
        nextImages = { ...imageForm, [fieldKey]: url };
      }
      await updateSiteSettings({ images: nextImages });
      setImageForm(nextImages);
      setSaveMessage({ type: 'success', text: 'Image updated.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingKey('');
    }
  }

  async function handleHeroFileUpload(file) {
    if (!file) return;
    setUploadingKey('heroBannerUrls');
    setSaveMessage({ type: '', text: '' });
    try {
      const url = await uploadImageFile(file);
      setNewHeroUrl(url);
      setSaveMessage({ type: 'success', text: 'Image uploaded. Click "Add Slide" to publish.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingKey('');
    }
  }

  async function handleAddHeroUrl(e) {
    if (e) e.preventDefault();
    const trimmed = newHeroUrl.trim();
    if (!trimmed) return;
    setSaving(true);
    setSaveMessage({ type: '', text: '' });
    try {
      const nextImages = {
        ...imageForm,
        heroBannerUrls: [...(imageForm.heroBannerUrls || []), trimmed],
      };
      await updateSiteSettings({ images: nextImages });
      setImageForm(nextImages);
      setNewHeroUrl('');
      setSaveMessage({ type: 'success', text: 'Hero slide added.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleRemoveHeroSlide(indexToRemove) {
    setSaveMessage({ type: '', text: '' });
    try {
      const nextImages = {
        ...imageForm,
        heroBannerUrls: (imageForm.heroBannerUrls || []).filter((_, i) => i !== indexToRemove),
      };
      await updateSiteSettings({ images: nextImages });
      setImageForm(nextImages);
      setSaveMessage({ type: 'success', text: 'Hero slide removed.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    }
  }

  async function handleClearAllHeroSlides() {
    setSaveMessage({ type: '', text: '' });
    try {
      const nextImages = { ...imageForm, heroBannerUrls: [] };
      await updateSiteSettings({ images: nextImages });
      setImageForm(nextImages);
      setSaveMessage({ type: 'success', text: 'All hero slides removed.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    }
  }

  async function handleRemoveSlotImage(fieldKey, group = 'root') {
    setSaveMessage({ type: '', text: '' });
    try {
      let nextImages = { ...imageForm };
      if (group === 'divisionHero') {
        nextImages = {
          ...imageForm,
          divisionHeroImages: { ...(imageForm.divisionHeroImages || {}), [fieldKey]: '' },
        };
      } else if (group === 'division') {
        nextImages = {
          ...imageForm,
          divisionImages: { ...imageForm.divisionImages, [fieldKey]: '' },
        };
      } else {
        nextImages = { ...imageForm, [fieldKey]: '' };
      }
      await updateSiteSettings({ images: nextImages });
      setImageForm(nextImages);
      setSaveMessage({ type: 'success', text: 'Image removed.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    }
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

  function getIndustryServicesList(ind) {
    const customList = customContent.industryServices?.[ind.id];
    if (Array.isArray(customList)) return customList;
    return (ind.relevantDivisions || []).map((divName) => ({
      id: divName,
      title: divName,
      imageUrl: '',
    }));
  }

  async function handleAddIndustryService(ind) {
    const draft = newIndustryServices[ind.id] || { title: '', imageUrl: '' };
    if (!draft.title.trim()) return;
    const currentList = getIndustryServicesList(ind);
    const nextList = [
      ...currentList,
      {
        id: `svc-${Date.now()}`,
        title: draft.title.trim(),
        imageUrl: (draft.imageUrl || '').trim(),
      },
    ];
    const next = {
      ...customContent,
      industryServices: {
        ...(customContent.industryServices || {}),
        [ind.id]: nextList,
      },
    };
    await saveCustomSection(next, `Service added to ${ind.title}.`);
    setNewIndustryServices((prev) => ({ ...prev, [ind.id]: { title: '', imageUrl: '' } }));
  }

  async function handleRemoveIndustryService(ind, serviceId) {
    const currentList = getIndustryServicesList(ind);
    const nextList = currentList.filter((s) => (s.id || s.title) !== serviceId);
    const next = {
      ...customContent,
      industryServices: {
        ...(customContent.industryServices || {}),
        [ind.id]: nextList,
      },
    };
    await saveCustomSection(next, `Service removed from ${ind.title}.`);
  }

  async function handleIndustryServiceImageChange(ind, serviceId, fileOrEmpty) {
    setSaveMessage({ type: '', text: '' });
    try {
      let nextUrl = '';
      if (fileOrEmpty && typeof fileOrEmpty !== 'string') {
        setUploadingKey(`ind-svc-${ind.id}-${serviceId}`);
        nextUrl = await uploadImageFile(fileOrEmpty);
      }
      const currentList = getIndustryServicesList(ind);
      const nextList = currentList.map((s) =>
        (s.id || s.title) === serviceId ? { ...s, imageUrl: nextUrl } : s
      );
      const next = {
        ...customContent,
        industryServices: {
          ...(customContent.industryServices || {}),
          [ind.id]: nextList,
        },
      };
      await saveCustomSection(next, nextUrl ? 'Service image updated.' : 'Service image removed.');
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingKey('');
    }
  }

  async function handleNewIndustryServiceImageUpload(indId, file) {
    if (!file) return;
    setUploadingKey(`new-ind-svc-${indId}`);
    setSaveMessage({ type: '', text: '' });
    try {
      const url = await uploadImageFile(file);
      setNewIndustryServices((prev) => ({
        ...prev,
        [indId]: { ...(prev[indId] || { title: '', imageUrl: '' }), imageUrl: url },
      }));
      setSaveMessage({ type: 'success', text: 'Service image uploaded.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingKey('');
    }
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

  async function handleDeleteIndustry(id, isBuiltin = false) {
    const next = isBuiltin
      ? {
        ...customContent,
        hiddenBuiltins: {
          ...customContent.hiddenBuiltins,
          industries: Array.from(new Set([...(customContent.hiddenBuiltins?.industries || []), id])),
        },
      }
      : {
        ...customContent,
        industries: customContent.industries.filter((i) => i.id !== id),
      };
    await saveCustomSection(next, 'Industry card deleted.');
  }

  async function handleDeleteTech(id, isBuiltin = false) {
    const next = isBuiltin
      ? {
        ...customContent,
        hiddenBuiltins: {
          ...customContent.hiddenBuiltins,
          technologies: Array.from(
            new Set([...(customContent.hiddenBuiltins?.technologies || []), id])
          ),
        },
      }
      : {
        ...customContent,
        technologies: customContent.technologies.filter((t) => t.id !== id),
      };
    await saveCustomSection(next, 'Technology card deleted.');
  }

  async function handleDeleteClient(keyOrId, isBuiltin = false) {
    const next = isBuiltin
      ? {
        ...customContent,
        hiddenBuiltins: {
          ...customContent.hiddenBuiltins,
          clients: Array.from(new Set([...(customContent.hiddenBuiltins?.clients || []), keyOrId])),
        },
      }
      : {
        ...customContent,
        clients: customContent.clients.filter((c) => c.id !== keyOrId),
      };
    await saveCustomSection(next, 'Client card deleted.');
  }

  async function handleAddLeadership(e) {
    e.preventDefault();
    if (!newLeadership.name.trim()) return;
    const next = {
      ...customContent,
      leadership: [
        ...customContent.leadership,
        {
          id: `lead-${Date.now()}`,
          name: newLeadership.name.trim(),
          role: newLeadership.role.trim(),
          focus: newLeadership.focus.trim(),
          imageUrl: newLeadership.imageUrl.trim(),
        },
      ],
    };
    await saveCustomSection(next, 'New Leadership card added.');
    setNewLeadership({ name: '', role: '', focus: '', imageUrl: '' });
  }

  async function handleDeleteLeadership(keyOrId, isBuiltin = false) {
    const next = isBuiltin
      ? {
        ...customContent,
        hiddenBuiltins: {
          ...customContent.hiddenBuiltins,
          leadership: Array.from(
            new Set([...(customContent.hiddenBuiltins?.leadership || []), keyOrId])
          ),
        },
      }
      : {
        ...customContent,
        leadership: customContent.leadership.filter((p) => p.id !== keyOrId),
      };
    await saveCustomSection(next, 'Leadership card deleted.');
  }

  async function handleRestoreBuiltins(sectionKey) {
    const next = {
      ...customContent,
      hiddenBuiltins: {
        ...customContent.hiddenBuiltins,
        [sectionKey]: [],
      },
    };
    await saveCustomSection(next, 'Default cards restored.');
  }

  async function handleNewCardImageUpload(file, target) {
    if (!file) return;
    setUploadingKey(`new-${target}`);
    setSaveMessage({ type: '', text: '' });
    try {
      const url = await uploadImageFile(file);
      if (target === 'industry') setNewIndustry((p) => ({ ...p, imageUrl: url }));
      if (target === 'tech') setNewTech((p) => ({ ...p, imageUrl: url }));
      if (target === 'client') setNewClient((p) => ({ ...p, imageUrl: url }));
      if (target === 'leadership') setNewLeadership((p) => ({ ...p, imageUrl: url }));
      setSaveMessage({ type: 'success', text: 'Image uploaded for new card.' });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingKey('');
    }
  }

  async function handleCardImageChange(section, idOrKey, isBuiltin, fileOrEmpty) {
    setSaveMessage({ type: '', text: '' });
    try {
      let nextUrl = '';
      if (fileOrEmpty && typeof fileOrEmpty !== 'string') {
        setUploadingKey(`card-${section}-${idOrKey}`);
        nextUrl = await uploadImageFile(fileOrEmpty);
      }

      if (isBuiltin) {
        const imgKey =
          section === 'industries'
            ? 'industryImages'
            : section === 'technologies'
              ? 'technologyImages'
              : section === 'leadership'
                ? 'leadershipImages'
                : 'clientImages';
        const nextImages = {
          ...imageForm,
          [imgKey]: { ...(imageForm[imgKey] || {}), [idOrKey]: nextUrl },
        };
        await updateSiteSettings({ images: nextImages });
        setImageForm(nextImages);
      } else {
        const nextCustom = {
          ...customContent,
          [section]: customContent[section].map((item) =>
            item.id === idOrKey ? { ...item, imageUrl: nextUrl } : item
          ),
        };
        await updateSiteSettings({ customContent: nextCustom });
        setCustomContent(nextCustom);
      }
      setSaveMessage({
        type: 'success',
        text: nextUrl ? 'Card image updated.' : 'Card image removed.',
      });
    } catch (err) {
      setSaveMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingKey('');
    }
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
            {
              id: 'submissions',
              label: 'Submissions',
              icon: Inbox,
              desc: `${totalSubmissionsCount} enquiries, apps & reports`,
            },
            { id: 'contact', label: 'Contact & Offices', icon: Phone, desc: 'Phones, emails & addresses' },
            { id: 'images', label: 'Images & Hero Slides', icon: ImageIcon, desc: 'Logo, hero & division banners' },
            { id: 'cards', label: 'Add Cards & Jobs', icon: Layers, desc: 'Industries, Tech, Clients, Team, Jobs' },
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
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 border-l-2 text-left transition-colors cursor-pointer ${active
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
              className={`flex items-start gap-2.5 p-4 text-[14px] border ${saveMessage.type === 'success'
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

          {/* TAB 0: Customer & Career Submissions */}
          {activeTab === 'submissions' && (
            <div className="flex flex-col gap-6 animate-page-enter">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#cbd5e1] p-5 kroda-card-lift">
                <div>
                  <h2 className="font-heading text-[20px] font-medium text-[#0b2545]">
                    Customer &amp; Career Submissions ({totalSubmissionsCount})
                  </h2>
                  <p className="text-[13px] text-[#64748b]">
                    Review Enquiries, Career Applications, Fraud Reports, and Grievances, and update status.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fetchSubmissions}
                  disabled={refreshingSubs}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium border border-[#cbd5e1] hover:border-[#1b75bc] bg-white px-3.5 py-2 rounded-[4px] cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshingSubs ? 'animate-spin' : ''}`} />
                  {refreshingSubs ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>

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
                      className={`text-left bg-white border p-4 transition-colors cursor-pointer kroda-card-lift ${active ? 'border-[#1b75bc] bg-[#f2f5f9]' : 'border-[#cbd5e1] hover:border-[#1b75bc]'
                        }`}
                    >
                      <p className="font-heading text-[24px] font-medium text-[#0b2545]">
                        <AnimatedCounter value={card.count} />
                      </p>
                      <p className="text-[13px] text-[#64748b] mt-0.5">{card.label}</p>
                    </button>
                  );
                })}
              </div>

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
                      className={`px-3 py-1.5 text-[13px] font-medium rounded-[4px] border cursor-pointer transition-colors ${subCategory === tab.id
                        ? 'bg-[var(--kroda-navy)] text-white border-[var(--kroda-navy)]'
                        : 'bg-white text-[#222] border-[#cbd5e1] hover:border-[#1b75bc]'
                        }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {[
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
              ]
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
            </div>
          )}

          {/* TAB 1: Contact & Offices */}
          {activeTab === 'contact' && (
            <form onSubmit={handleSaveContact} className="flex flex-col gap-6 animate-page-enter">
              <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-5 kroda-card-lift">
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
            <div className="flex flex-col gap-6 animate-page-enter">
              {/* Sub-page Switcher for Images & Hero Slides */}
              <div className="bg-[#f2f5f9] border border-[#cbd5e1] p-4 flex flex-col gap-3">
                <p className="font-heading text-[14px] font-medium text-[#0b2545]">
                  Select Image Section to Manage
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'hero', label: `Hero Banner Slides (${(imageForm.heroBannerUrls || []).length})` },
                    { id: 'brand', label: 'Home & Brand' },
                    { id: 'about', label: 'About Us' },
                    { id: 'divisions', label: 'Services' },
                    { id: 'industries-tech', label: 'Industries & Technology' },
                  ].map((sec) => {
                    const selected = activeImageSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => {
                          setSaveMessage({ type: '', text: '' });
                          setSearchParams({ tab: 'images', section: sec.id });
                        }}
                        className={`px-4 py-2 text-[14px] font-medium rounded-[4px] border transition-colors cursor-pointer ${selected
                          ? 'bg-[var(--kroda-navy)] text-white border-[var(--kroda-navy)]'
                          : 'bg-white text-[#0b2545] border-[#cbd5e1] hover:border-[#1b75bc]'
                          }`}
                      >
                        {sec.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Multi-Image Hero Slider Card */}
              {activeImageSection === 'hero' && (
                <form onSubmit={handleAddHeroUrl} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Home Hero Banner Slides — Add &amp; Remove ({(imageForm.heroBannerUrls || []).length})
                    </h2>
                    {(imageForm.heroBannerUrls || []).length > 0 && (
                      <button
                        type="button"
                        onClick={handleClearAllHeroSlides}
                        className="text-[12px] text-red-600 hover:underline cursor-pointer"
                      >
                        Clear all slides
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={newHeroUrl}
                      onChange={(e) => setNewHeroUrl(e.target.value)}
                      placeholder="Image URL or upload"
                      className="flex-1 min-w-[180px] border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                    />
                    <label className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-[#f2f5f9] border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-2 rounded-[4px] cursor-pointer">
                      <Upload className="w-4 h-4 text-[#1b75bc]" />
                      <span>{uploadingKey === 'heroBannerUrls' ? 'Uploading...' : 'Upload Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleHeroFileUpload(e.target.files?.[0])}
                      />
                    </label>
                    {newHeroUrl && (
                      <button
                        type="button"
                        onClick={() => setNewHeroUrl('')}
                        className="inline-flex items-center gap-1 text-[13px] border border-red-300 text-red-700 px-3 py-2 rounded-[4px] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Image
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving || !newHeroUrl.trim()}
                      className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] disabled:opacity-60 text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add Slide
                    </button>
                  </div>

                  {(imageForm.heroBannerUrls || []).length === 0 ? (
                    <div className="border border-dashed border-[#cbd5e1] p-4 text-center text-[13px] text-[#64748b]">
                      No hero slides added yet. Upload or paste an image above and click Add Slide.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                      {(imageForm.heroBannerUrls || []).map((url, idx) => (
                        <div
                          key={`${url}-${idx}`}
                          className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={url}
                              alt={`Hero Slide ${idx + 1}`}
                              className="w-16 h-10 object-cover border border-[#cbd5e1] shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-medium text-[14px] text-[#0b2545]">Slide #{idx + 1}</p>
                              <p className="text-[12px] text-[#64748b] truncate max-w-md">{url}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveHeroSlide(idx)}
                            className="inline-flex items-center gap-1 text-[12px] font-medium text-red-600 hover:underline shrink-0 cursor-pointer w-fit"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Remove Slide
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </form>
              )}

              {/* Home & Brand Slots */}
              {activeImageSection === 'brand' && (
                <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <h2 className="font-heading text-[19px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                    Home &amp; Brand Images — Upload &amp; Remove
                  </h2>
                  <div className="divide-y divide-[#cbd5e1]">
                    {[
                      { key: 'logoUrl', label: 'Website Logo (Header & Footer)' },
                      { key: 'lifeAtKrodaImageUrl', label: 'Home — Life at Kroda Team Photo' },
                    ].map((slot) => (
                      <div
                        key={slot.key}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {imageForm[slot.key] && (
                            <img
                              src={imageForm[slot.key]}
                              alt={slot.label}
                              className="w-10 h-10 object-cover border border-[#cbd5e1] shrink-0 bg-white"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-[14px] text-[#0b2545]">{slot.label}</p>
                            <p className="text-[12px] text-[#64748b] truncate max-w-xs">
                              {imageForm[slot.key] || 'No image uploaded'}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2.5 py-1 rounded-[4px] cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                            <span>{uploadingKey === slot.key ? 'Uploading...' : 'Image'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e.target.files?.[0], slot.key, 'root')}
                            />
                          </label>
                          {imageForm[slot.key] && (
                            <button
                              type="button"
                              onClick={() => handleRemoveSlotImage(slot.key, 'root')}
                              className="text-[12px] border border-red-300 text-red-700 px-2.5 py-1 rounded-[4px] cursor-pointer"
                            >
                              Remove Image
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* About Us Section (All About pages rendered directly) */}
              {activeImageSection === 'about' && (
                <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <h2 className="font-heading text-[19px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                    About Us Pages — Hero &amp; Section Images
                  </h2>
                  <div className="divide-y divide-[#cbd5e1]">
                    {[
                      { key: 'aboutHeroImageUrl', label: 'About Us — Hero Banner Image' },
                      { key: 'aboutImageUrl', label: 'About Us — Company Overview Photo' },
                      { key: 'missionHeroImageUrl', label: 'Our Mission & Vision — Hero Banner Image' },
                      { key: 'valuesHeroImageUrl', label: 'Our Values — Hero Banner Image' },
                      { key: 'whyChooseUsHeroImageUrl', label: 'Why Choose Us — Hero Banner Image' },
                      { key: 'approachHeroImageUrl', label: 'Our Approach — Hero Banner Image' },
                      { key: 'leadershipHeroImageUrl', label: 'Leadership Team — Hero Banner Image' },
                      { key: 'networkHeroImageUrl', label: 'Pan-India Network — Hero Banner Image' },
                    ].map((slot) => (
                      <div
                        key={slot.key}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {imageForm[slot.key] && (
                            <img
                              src={imageForm[slot.key]}
                              alt={slot.label}
                              className="w-10 h-10 object-cover border border-[#cbd5e1] shrink-0 bg-white"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-[14px] text-[#0b2545]">{slot.label}</p>
                            <p className="text-[12px] text-[#64748b] truncate max-w-xs">
                              {imageForm[slot.key] || 'No image uploaded'}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2.5 py-1 rounded-[4px] cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                            <span>{uploadingKey === slot.key ? 'Uploading...' : 'Image'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e.target.files?.[0], slot.key, 'root')}
                            />
                          </label>
                          {imageForm[slot.key] && (
                            <button
                              type="button"
                              onClick={() => handleRemoveSlotImage(slot.key, 'root')}
                              className="text-[12px] border border-red-300 text-red-700 px-2.5 py-1 rounded-[4px] cursor-pointer"
                            >
                              Remove Image
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Industries & Technology Section (All slots rendered directly) */}
              {activeImageSection === 'industries-tech' && (
                <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <h2 className="font-heading text-[19px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                    Industries &amp; Technology — Hero &amp; Section Images
                  </h2>
                  <div className="divide-y divide-[#cbd5e1]">
                    {[
                      { key: 'industriesHeroImageUrl', label: 'Industries We Serve — Hero Banner Image' },
                      { key: 'technologyHeroImageUrl', label: 'Technology & Platforms — Hero Banner Image' },
                      { key: 'technologyImageUrl', label: 'Technology — Built In-House Section Photo' },
                    ].map((slot) => (
                      <div
                        key={slot.key}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {imageForm[slot.key] && (
                            <img
                              src={imageForm[slot.key]}
                              alt={slot.label}
                              className="w-10 h-10 object-cover border border-[#cbd5e1] shrink-0 bg-white"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-[14px] text-[#0b2545]">{slot.label}</p>
                            <p className="text-[12px] text-[#64748b] truncate max-w-xs">
                              {imageForm[slot.key] || 'No image uploaded'}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2.5 py-1 rounded-[4px] cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                            <span>{uploadingKey === slot.key ? 'Uploading...' : 'Image'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e.target.files?.[0], slot.key, 'root')}
                            />
                          </label>
                          {imageForm[slot.key] && (
                            <button
                              type="button"
                              onClick={() => handleRemoveSlotImage(slot.key, 'root')}
                              className="text-[12px] border border-red-300 text-red-700 px-2.5 py-1 rounded-[4px] cursor-pointer"
                            >
                              Remove Image
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Service Divisions 13.1 - 13.8 + Our Services Overview Hero */}
              {activeImageSection === 'divisions' && (
                <div className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <h2 className="font-heading text-[19px] font-medium text-[#0b2545] border-b border-[#cbd5e1] pb-3">
                    Services Section — Our Services Hero &amp; Divisions
                  </h2>
                  <div className="divide-y divide-[#cbd5e1]">
                    <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {imageForm.servicesHeroImageUrl && (
                          <img
                            src={imageForm.servicesHeroImageUrl}
                            alt="Our Services Hero"
                            className="w-10 h-10 object-cover border border-[#cbd5e1] shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-medium text-[14px] text-[#0b2545]">
                            Our Services (All Services Overview Hero)
                          </p>
                          <p className="text-[12px] text-[#64748b] truncate max-w-xs">
                            {imageForm.servicesHeroImageUrl || 'No hero image uploaded'}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2.5 py-1 rounded-[4px] cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                          <span>
                            {uploadingKey === 'servicesHeroImageUrl' ? 'Uploading...' : 'Hero Image'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e.target.files?.[0], 'servicesHeroImageUrl', 'root')
                            }
                          />
                        </label>
                        {imageForm.servicesHeroImageUrl && (
                          <button
                            type="button"
                            onClick={() => handleRemoveSlotImage('servicesHeroImageUrl', 'root')}
                            className="text-[12px] border border-red-300 text-red-700 px-2.5 py-1 rounded-[4px] cursor-pointer"
                          >
                            Remove Hero
                          </button>
                        )}
                      </div>
                    </div>
                    {SERVICE_DIVISIONS.map((div) => {
                      const currentUrl = imageForm.divisionImages?.[div.slug] || '';
                      const currentHeroUrl = imageForm.divisionHeroImages?.[div.slug] || '';
                      return (
                        <div key={div.slug} className="py-3 flex flex-col gap-2.5">
                          <p className="font-medium text-[14px] text-[#0b2545]">
                            {div.code} – {div.title}
                          </p>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#f2f5f9] border border-[#cbd5e1] p-2.5">
                            <div className="flex items-center gap-3 min-w-0">
                              {currentHeroUrl && (
                                <img
                                  src={currentHeroUrl}
                                  alt={`${div.title} Hero`}
                                  className="w-9 h-9 object-cover border border-[#cbd5e1] shrink-0"
                                />
                              )}
                              <p className="text-[12px] text-[#64748b] truncate max-w-xs">
                                Hero Banner: {currentHeroUrl || 'No hero image'}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-white px-2.5 py-1 rounded-[4px] cursor-pointer">
                                <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                                <span>
                                  {uploadingKey === `div-hero-${div.slug}` ? 'Uploading...' : 'Hero Image'}
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => handleFileUpload(e.target.files?.[0], div.slug, 'divisionHero')}
                                />
                              </label>
                              {currentHeroUrl && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSlotImage(div.slug, 'divisionHero')}
                                  className="text-[12px] border border-red-300 text-red-700 bg-white px-2.5 py-1 rounded-[4px] cursor-pointer"
                                >
                                  Remove Hero
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#f2f5f9] border border-[#cbd5e1] p-2.5">
                            <div className="flex items-center gap-3 min-w-0">
                              {currentUrl && (
                                <img
                                  src={currentUrl}
                                  alt={div.title}
                                  className="w-9 h-9 object-cover border border-[#cbd5e1] shrink-0"
                                />
                              )}
                              <p className="text-[12px] text-[#64748b] truncate max-w-xs">
                                Overview Card: {currentUrl || 'No showcase image'}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-white px-2.5 py-1 rounded-[4px] cursor-pointer">
                                <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                                <span>{uploadingKey === div.slug ? 'Uploading...' : 'Showcase Image'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => handleFileUpload(e.target.files?.[0], div.slug, 'division')}
                                />
                              </label>
                              {currentUrl && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSlotImage(div.slug, 'division')}
                                  className="text-[12px] border border-red-300 text-red-700 bg-white px-2.5 py-1 rounded-[4px] cursor-pointer"
                                >
                                  Remove Showcase
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Add Cards & Jobs (Industries, Technology, Clients, Leadership, Careers) */}
          {activeTab === 'cards' && (
            <div className="flex flex-col gap-6 animate-page-enter">
              {/* Sub-page Switcher for Add Cards & Jobs */}
              <div className="bg-[#f2f5f9] border border-[#cbd5e1] p-4 flex flex-col gap-3">
                <p className="font-heading text-[14px] font-medium text-[#0b2545]">
                  Select Section to Manage
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'industries', label: 'Industries We Serve' },
                    { id: 'technology', label: 'Technology & Platforms' },
                    { id: 'clients', label: 'Our Clients' },
                    { id: 'careers', label: 'Careers & Jobs' },
                    { id: 'leadership', label: 'Leadership Team' },
                  ].map((sec) => {
                    const selected = activeCardSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => {
                          setSaveMessage({ type: '', text: '' });
                          setSearchParams({ tab: 'cards', section: sec.id });
                        }}
                        className={`px-4 py-2 text-[14px] font-medium rounded-[4px] border transition-colors cursor-pointer ${selected
                          ? 'bg-[var(--kroda-navy)] text-white border-[var(--kroda-navy)]'
                          : 'bg-white text-[#0b2545] border-[#cbd5e1] hover:border-[#1b75bc]'
                          }`}
                      >
                        {sec.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 1. Industries We Serve */}
              {activeCardSection === 'industries' && (
                <form onSubmit={handleAddIndustry} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Industries We Serve — Add, Edit Image &amp; Delete Cards
                    </h2>
                    {(customContent.hiddenBuiltins?.industries || []).length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleRestoreBuiltins('industries')}
                        className="text-[12px] text-[#1b75bc] hover:underline cursor-pointer"
                      >
                        Restore deleted default cards ({customContent.hiddenBuiltins.industries.length})
                      </button>
                    )}
                  </div>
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
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={newIndustry.imageUrl}
                      onChange={(e) => setNewIndustry({ ...newIndustry, imageUrl: e.target.value })}
                      placeholder="Image URL or upload"
                      className="flex-1 min-w-[180px] border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                    />
                    <label className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-[#f2f5f9] border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-2 rounded-[4px] cursor-pointer">
                      <Upload className="w-4 h-4 text-[#1b75bc]" />
                      <span>{uploadingKey === 'new-industry' ? 'Uploading...' : 'Upload Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleNewCardImageUpload(e.target.files?.[0], 'industry')}
                      />
                    </label>
                    {newIndustry.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setNewIndustry({ ...newIndustry, imageUrl: '' })}
                        className="inline-flex items-center gap-1 text-[13px] border border-red-300 text-red-700 px-3 py-2 rounded-[4px] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Image
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add Industry
                    </button>
                  </div>

                  <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                    {[
                      ...INDUSTRIES.filter(
                        (i) => !(customContent.hiddenBuiltins?.industries || []).includes(i.id)
                      ).map((i) => ({ ...i, isBuiltin: true, img: imageForm.industryImages?.[i.id] || '' })),
                      ...customContent.industries.map((i) => ({
                        ...i,
                        isBuiltin: false,
                        img: i.imageUrl || '',
                      })),
                    ].map((ind) => {
                      const servicesList = getIndustryServicesList(ind);
                      const svcDraft = newIndustryServices[ind.id] || { title: '', imageUrl: '' };
                      return (
                        <div key={ind.id} className="py-4 flex flex-col gap-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              {ind.img && (
                                <img
                                  src={ind.img}
                                  alt={ind.title}
                                  className="w-10 h-10 object-cover border border-[#cbd5e1] shrink-0"
                                />
                              )}
                              <div>
                                <p className="font-medium text-[14px] text-[#0b2545]">{ind.title}</p>
                                <p className="text-[12px] text-[#64748b]">{ind.summary}</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2.5 py-1 rounded-[4px] cursor-pointer">
                                <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                                <span>
                                  {uploadingKey === `card-industries-${ind.id}` ? 'Uploading...' : 'Image'}
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleCardImageChange('industries', ind.id, ind.isBuiltin, e.target.files?.[0])
                                  }
                                />
                              </label>
                              {ind.img && (
                                <button
                                  type="button"
                                  onClick={() => handleCardImageChange('industries', ind.id, ind.isBuiltin, '')}
                                  className="text-[12px] border border-red-300 text-red-700 px-2.5 py-1 rounded-[4px] cursor-pointer"
                                >
                                  Remove Image
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteIndustry(ind.id, ind.isBuiltin)}
                                className="text-[12px] text-red-600 hover:underline inline-flex items-center gap-1 px-2 py-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Delete Card
                              </button>
                            </div>
                          </div>

                          {/* Services inside this Industry */}
                          <div className="bg-[#f2f5f9] border border-[#cbd5e1] p-3 flex flex-col gap-2.5">
                            <p className="text-[12px] font-medium text-[#0b2545]">
                              Services inside {ind.title} ({servicesList.length})
                            </p>
                            <div className="flex flex-col gap-2">
                              {servicesList.map((svc) => {
                                const svcKey = svc.id || svc.title;
                                return (
                                  <div
                                    key={svcKey}
                                    className="bg-white border border-[#cbd5e1] px-3 py-2 flex flex-wrap items-center justify-between gap-2"
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      {svc.imageUrl && (
                                        <img
                                          src={svc.imageUrl}
                                          alt={svc.title}
                                          className="w-7 h-7 object-contain border border-[#cbd5e1] bg-white shrink-0"
                                        />
                                      )}
                                      <span className="text-[13px] text-[#0b2545] font-medium truncate">
                                        {svc.title}
                                      </span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                                      <label className="inline-flex items-center gap-1 text-[11px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2 py-1 rounded-[4px] cursor-pointer">
                                        <Upload className="w-3 h-3 text-[#1b75bc]" />
                                        <span>
                                          {uploadingKey === `ind-svc-${ind.id}-${svcKey}`
                                            ? 'Uploading...'
                                            : 'Image'}
                                        </span>
                                        <input
                                          type="file"
                                          accept="image/*"
                                          className="hidden"
                                          onChange={(e) =>
                                            handleIndustryServiceImageChange(ind, svcKey, e.target.files?.[0])
                                          }
                                        />
                                      </label>
                                      {svc.imageUrl && (
                                        <button
                                          type="button"
                                          onClick={() => handleIndustryServiceImageChange(ind, svcKey, '')}
                                          className="text-[11px] border border-red-300 text-red-700 px-2 py-1 rounded-[4px] cursor-pointer"
                                        >
                                          Remove Image
                                        </button>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveIndustryService(ind, svcKey)}
                                        className="text-[11px] text-red-600 hover:underline inline-flex items-center gap-1 px-1.5 py-1 cursor-pointer"
                                      >
                                        <Trash2 className="w-3 h-3" /> Remove
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <input
                                type="text"
                                value={svcDraft.title}
                                onChange={(e) =>
                                  setNewIndustryServices((prev) => ({
                                    ...prev,
                                    [ind.id]: { ...svcDraft, title: e.target.value },
                                  }))
                                }
                                placeholder={`Add service to ${ind.title}...`}
                                className="flex-1 min-w-[160px] bg-white border border-[#cbd5e1] rounded-[4px] px-3 py-1.5 text-[13px]"
                              />
                              <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-white px-2.5 py-1.5 rounded-[4px] cursor-pointer">
                                <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                                <span>
                                  {uploadingKey === `new-ind-svc-${ind.id}`
                                    ? 'Uploading...'
                                    : svcDraft.imageUrl
                                      ? 'Image Ready'
                                      : 'Upload Image'}
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleNewIndustryServiceImageUpload(ind.id, e.target.files?.[0])
                                  }
                                />
                              </label>
                              {svcDraft.imageUrl && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setNewIndustryServices((prev) => ({
                                      ...prev,
                                      [ind.id]: { ...svcDraft, imageUrl: '' },
                                    }))
                                  }
                                  className="text-[12px] border border-red-300 text-red-700 bg-white px-2 py-1.5 rounded-[4px] cursor-pointer"
                                >
                                  Clear
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={saving || !svcDraft.title.trim()}
                                onClick={() => handleAddIndustryService(ind)}
                                className="inline-flex items-center gap-1 bg-[var(--kroda-blue)] disabled:opacity-50 text-white px-3 py-1.5 rounded-[4px] text-[12px] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" /> Add Service
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </form>
              )}

              {/* 2. Technology & Platforms */}
              {activeCardSection === 'technology' && (
                <form onSubmit={handleAddTech} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Technology &amp; Platforms — Add, Edit Image &amp; Delete Cards
                    </h2>
                    {(customContent.hiddenBuiltins?.technologies || []).length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleRestoreBuiltins('technologies')}
                        className="text-[12px] text-[#1b75bc] hover:underline cursor-pointer"
                      >
                        Restore deleted default cards ({customContent.hiddenBuiltins.technologies.length})
                      </button>
                    )}
                  </div>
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
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={newTech.imageUrl}
                      onChange={(e) => setNewTech({ ...newTech, imageUrl: e.target.value })}
                      placeholder="Icon/Image URL or upload"
                      className="flex-1 min-w-[180px] border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                    />
                    <label className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-[#f2f5f9] border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-2 rounded-[4px] cursor-pointer">
                      <Upload className="w-4 h-4 text-[#1b75bc]" />
                      <span>{uploadingKey === 'new-tech' ? 'Uploading...' : 'Upload Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleNewCardImageUpload(e.target.files?.[0], 'tech')}
                      />
                    </label>
                    {newTech.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setNewTech({ ...newTech, imageUrl: '' })}
                        className="inline-flex items-center gap-1 text-[13px] border border-red-300 text-red-700 px-3 py-2 rounded-[4px] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Image
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add Technology
                    </button>
                  </div>

                  <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                    {[
                      ...BUILTIN_TECHNOLOGIES.filter(
                        (t) => !(customContent.hiddenBuiltins?.technologies || []).includes(t.id)
                      ).map((t) => ({ ...t, isBuiltin: true, img: imageForm.technologyImages?.[t.id] || '' })),
                      ...customContent.technologies.map((t) => ({
                        ...t,
                        isBuiltin: false,
                        img: t.imageUrl || '',
                      })),
                    ].map((tech) => (
                      <div key={tech.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {tech.img && (
                            <img
                              src={tech.img}
                              alt={tech.title}
                              className="w-10 h-10 object-cover border border-[#cbd5e1] shrink-0"
                            />
                          )}
                          <div>
                            <p className="font-medium text-[14px] text-[#0b2545]">{tech.title}</p>
                            <p className="text-[12px] text-[#64748b]">{tech.description}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2.5 py-1 rounded-[4px] cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                            <span>
                              {uploadingKey === `card-technologies-${tech.id}` ? 'Uploading...' : 'Image'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleCardImageChange(
                                  'technologies',
                                  tech.id,
                                  tech.isBuiltin,
                                  e.target.files?.[0]
                                )
                              }
                            />
                          </label>
                          {tech.img && (
                            <button
                              type="button"
                              onClick={() =>
                                handleCardImageChange('technologies', tech.id, tech.isBuiltin, '')
                              }
                              className="text-[12px] border border-red-300 text-red-700 px-2.5 py-1 rounded-[4px] cursor-pointer"
                            >
                              Remove Image
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteTech(tech.id, tech.isBuiltin)}
                            className="text-[12px] text-red-600 hover:underline inline-flex items-center gap-1 px-2 py-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete Card
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </form>
              )}

              {/* 3. Our Clients */}
              {activeCardSection === 'clients' && (
                <form onSubmit={handleAddClient} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Our Clients — Add, Edit Logo &amp; Delete Cards
                    </h2>
                    {(customContent.hiddenBuiltins?.clients || []).length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleRestoreBuiltins('clients')}
                        className="text-[12px] text-[#1b75bc] hover:underline cursor-pointer"
                      >
                        Restore deleted default cards ({customContent.hiddenBuiltins.clients.length})
                      </button>
                    )}
                  </div>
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
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={newClient.imageUrl}
                      onChange={(e) => setNewClient({ ...newClient, imageUrl: e.target.value })}
                      placeholder="Logo URL or upload"
                      className="flex-1 min-w-[180px] border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                    />
                    <label className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-[#f2f5f9] border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-2 rounded-[4px] cursor-pointer">
                      <Upload className="w-4 h-4 text-[#1b75bc]" />
                      <span>{uploadingKey === 'new-client' ? 'Uploading...' : 'Upload Logo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleNewCardImageUpload(e.target.files?.[0], 'client')}
                      />
                    </label>
                    {newClient.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setNewClient({ ...newClient, imageUrl: '' })}
                        className="inline-flex items-center gap-1 text-[13px] border border-red-300 text-red-700 px-3 py-2 rounded-[4px] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Logo
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add Client
                    </button>
                  </div>

                  <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                    {[
                      ...CLIENTS.filter(
                        (c) => !(customContent.hiddenBuiltins?.clients || []).includes(c.name)
                      ).map((c) => ({
                        ...c,
                        keyId: c.name,
                        isBuiltin: true,
                        img: imageForm.clientImages?.[c.name] || '',
                      })),
                      ...customContent.clients.map((c) => ({
                        ...c,
                        keyId: c.id,
                        isBuiltin: false,
                        img: c.imageUrl || '',
                      })),
                    ].map((cl) => (
                      <div key={cl.keyId} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {cl.img && (
                            <img
                              src={cl.img}
                              alt={cl.name}
                              className="w-10 h-10 object-contain bg-white border border-[#cbd5e1] p-0.5 shrink-0"
                            />
                          )}
                          <div>
                            <p className="font-medium text-[14px] text-[#0b2545]">
                              {cl.name} <span className="text-[#64748b]">({cl.category})</span>
                            </p>
                            <p className="text-[12px] text-[#64748b]">{cl.work}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2.5 py-1 rounded-[4px] cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                            <span>
                              {uploadingKey === `card-clients-${cl.keyId}` ? 'Uploading...' : 'Logo'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleCardImageChange('clients', cl.keyId, cl.isBuiltin, e.target.files?.[0])
                              }
                            />
                          </label>
                          {cl.img && (
                            <button
                              type="button"
                              onClick={() => handleCardImageChange('clients', cl.keyId, cl.isBuiltin, '')}
                              className="text-[12px] border border-red-300 text-red-700 px-2.5 py-1 rounded-[4px] cursor-pointer"
                            >
                              Remove Logo
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteClient(cl.keyId, cl.isBuiltin)}
                            className="text-[12px] text-red-600 hover:underline inline-flex items-center gap-1 px-2 py-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete Card
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </form>
              )}

              {/* 4. Add Career Job Opening */}
              {activeCardSection === 'careers' && (
                <form onSubmit={handleAddJob} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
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
              )}

              {/* 5. Leadership Team */}
              {activeCardSection === 'leadership' && (
                <form onSubmit={handleAddLeadership} className="bg-white border border-[#cbd5e1] p-6 flex flex-col gap-4 animate-page-enter">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
                    <h2 className="font-heading text-[19px] font-medium text-[#0b2545]">
                      Leadership Team — Add, Edit Photo &amp; Delete Cards
                    </h2>
                    {(customContent.hiddenBuiltins?.leadership || []).length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleRestoreBuiltins('leadership')}
                        className="text-[12px] text-[#1b75bc] hover:underline cursor-pointer"
                      >
                        Restore deleted default cards ({customContent.hiddenBuiltins.leadership.length})
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={newLeadership.name}
                      onChange={(e) => setNewLeadership({ ...newLeadership, name: e.target.value })}
                      placeholder="Full Name *"
                      className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      required
                      value={newLeadership.role}
                      onChange={(e) => setNewLeadership({ ...newLeadership, role: e.target.value })}
                      placeholder="Role / Title *"
                      className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={newLeadership.focus}
                    onChange={(e) => setNewLeadership({ ...newLeadership, focus: e.target.value })}
                    placeholder="Key Focus / Bio *"
                    className="border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={newLeadership.imageUrl}
                      onChange={(e) => setNewLeadership({ ...newLeadership, imageUrl: e.target.value })}
                      placeholder="Photo URL or upload"
                      className="flex-1 min-w-[180px] border border-[#cbd5e1] rounded-[4px] px-3.5 py-2 text-[14px]"
                    />
                    <label className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-[#f2f5f9] border border-[#cbd5e1] hover:border-[#1b75bc] px-3 py-2 rounded-[4px] cursor-pointer">
                      <Upload className="w-4 h-4 text-[#1b75bc]" />
                      <span>{uploadingKey === 'new-leadership' ? 'Uploading...' : 'Upload Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleNewCardImageUpload(e.target.files?.[0], 'leadership')}
                      />
                    </label>
                    {newLeadership.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setNewLeadership({ ...newLeadership, imageUrl: '' })}
                        className="inline-flex items-center gap-1 text-[13px] border border-red-300 text-red-700 px-3 py-2 rounded-[4px] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Photo
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-1.5 bg-[var(--kroda-blue)] text-white px-4 py-2 rounded-[4px] text-[14px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add Leader
                    </button>
                  </div>

                  <div className="divide-y divide-[#cbd5e1] border-t border-[#cbd5e1] pt-2">
                    {[
                      ...LEADERSHIP.filter(
                        (p) => !(customContent.hiddenBuiltins?.leadership || []).includes(p.name)
                      ).map((p) => ({
                        ...p,
                        keyId: p.name,
                        isBuiltin: true,
                        img: imageForm.leadershipImages?.[p.name] || '',
                      })),
                      ...customContent.leadership.map((p) => ({
                        ...p,
                        keyId: p.id,
                        isBuiltin: false,
                        img: p.imageUrl || '',
                      })),
                    ].map((person) => (
                      <div
                        key={person.keyId}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          {person.img && (
                            <img
                              src={person.img}
                              alt={person.name}
                              className="w-10 h-10 object-cover border border-[#cbd5e1] shrink-0"
                            />
                          )}
                          <div>
                            <p className="font-medium text-[14px] text-[#0b2545]">
                              {person.name} <span className="text-[#64748b]">({person.role})</span>
                            </p>
                            <p className="text-[12px] text-[#64748b]">{person.focus}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <label className="inline-flex items-center gap-1 text-[12px] border border-[#cbd5e1] hover:border-[#1b75bc] bg-[#f2f5f9] px-2.5 py-1 rounded-[4px] cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#1b75bc]" />
                            <span>
                              {uploadingKey === `card-leadership-${person.keyId}`
                                ? 'Uploading...'
                                : 'Photo'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleCardImageChange(
                                  'leadership',
                                  person.keyId,
                                  person.isBuiltin,
                                  e.target.files?.[0]
                                )
                              }
                            />
                          </label>
                          {person.img && (
                            <button
                              type="button"
                              onClick={() =>
                                handleCardImageChange('leadership', person.keyId, person.isBuiltin, '')
                              }
                              className="text-[12px] border border-red-300 text-red-700 px-2.5 py-1 rounded-[4px] cursor-pointer"
                            >
                              Remove Photo
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteLeadership(person.keyId, person.isBuiltin)}
                            className="text-[12px] text-red-600 hover:underline inline-flex items-center gap-1 px-2 py-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete Card
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
