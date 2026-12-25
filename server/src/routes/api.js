const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const mongoose = require('mongoose');
const { env, isAdminAuthConfigured } = require('../config/env');
const Enquiry = require('../models/Enquiry');
const JobOpening = require('../models/JobOpening');
const CareerApplication = require('../models/CareerApplication');
const FraudReport = require('../models/FraudReport');
const Grievance = require('../models/Grievance');
const SiteSettings = require('../models/SiteSettings');
const UploadedImage = require('../models/UploadedImage');
const defaultJobs = require('../data/seedJobs');

const router = express.Router();

function createRateLimiter({ windowMs, max, message }) {
  const hits = new Map();
  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((ts) => now - ts < windowMs);
    if (recent.length >= max) {
      return res.status(429).json({ success: false, message });
    }
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) {
      for (const [key, list] of hits.entries()) {
        if (list.every((ts) => now - ts >= windowMs)) hits.delete(key);
      }
    }
    return next();
  };
}

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts. Please try again in 15 minutes.',
});

const publicFormLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many requests from this IP. Please try again later.',
});

const revokedAdminTokens = new Set();

function getAdminSessionKey() {
  const baseSecret = env.admin.sessionSecret || `abhi-admin:${env.admin.password}`;
  return crypto.createHash('sha256').update(baseSecret).digest();
}

function createAdminToken(ttlMs) {
  const payload = {
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + ttlMs,
    nonce: crypto.randomBytes(12).toString('hex'),
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sigB64 = crypto
    .createHmac('sha256', getAdminSessionKey())
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${sigB64}`;
}

function verifyAdminToken(token) {
  if (!isAdminAuthConfigured() || typeof token !== 'string' || !token.includes('.')) {
    return false;
  }
  if (revokedAdminTokens.has(token)) {
    return false;
  }
  const [payloadB64, sigB64] = token.split('.');
  if (!payloadB64 || !sigB64) return false;
  const expectedSigB64 = crypto
    .createHmac('sha256', getAdminSessionKey())
    .update(payloadB64)
    .digest('base64url');
  const expectedBuf = Buffer.from(expectedSigB64);
  const actualBuf = Buffer.from(sigB64);
  if (expectedBuf.length !== actualBuf.length || !crypto.timingSafeEqual(expectedBuf, actualBuf)) {
    return false;
  }
  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    return payload?.role === 'admin' && typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

function verifyAdminPassword(candidate) {
  if (!isAdminAuthConfigured() || typeof candidate !== 'string' || !candidate) {
    return false;
  }
  const expectedDigest = crypto.createHash('sha256').update(env.admin.password).digest();
  const actualDigest = crypto.createHash('sha256').update(candidate).digest();
  return crypto.timingSafeEqual(expectedDigest, actualDigest);
}

const DEFAULT_SETTINGS = {
  contact: {
    phones: ['+91 9311450431'],
    email: 'singhabhishek.engineer@gmail.com',
    careersEmail: 'singhabhishek.engineer@gmail.com',
    grievanceEmail: 'singhabhishek.engineer@gmail.com',
    registeredOffice: 'Sector-49, Noida, Uttar Pradesh, India',
    adminOffice: 'Sector-49, Noida, Uttar Pradesh, India',
    cin: 'singhabhishek.engineer@gmail.com',
  },
  images: {
    logoUrl: '/abhi-logo.png',
    heroBannerUrl: '',
    heroBannerUrls: [],
    aboutHeroImageUrl: '',
    aboutImageUrl: '',
    missionHeroImageUrl: '',
    valuesHeroImageUrl: '',
    whyChooseUsHeroImageUrl: '',
    approachHeroImageUrl: '',
    leadershipHeroImageUrl: '',
    networkHeroImageUrl: '',
    servicesHeroImageUrl: '',
    industriesHeroImageUrl: '',
    lifeAtAbhiImageUrl: '',
    technologyHeroImageUrl: '',
    technologyImageUrl: '',
    divisionHeroImages: {},
    divisionImages: {},
    industryImages: {},
    clientImages: {},
    leadershipImages: {},
    technologyImages: {},
  },
  customContent: {
    hiddenBuiltins: {
      industries: [],
      technologies: [],
      clients: [],
      leadership: [],
    },
    industries: [],
    technologies: [],
    clients: [],
    leadership: [],
    industryServices: {},
  },
  theme: {
    navy: '#0b2545',
    blue: '#1b75bc',
    orange: '#f7941d',
    mist: '#f2f5f9',
    mode: 'auto',
  },
};

// In-memory fallback store used only if MongoDB is not running locally
const memoryStore = {
  enquiries: [],
  applications: [],
  fraudReports: [],
  grievances: [],
  jobs: [...defaultJobs],
  media: new Map(),
  siteSettings: structuredClone(DEFAULT_SETTINGS),
};

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ success: false, message: 'Admin authentication required.' });
  }
  return next();
}

function normalizeSettings(doc) {
  if (!doc) return structuredClone(DEFAULT_SETTINGS);
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : doc;
  const divisionHeroImages =
    plain.images?.divisionHeroImages instanceof Map
      ? Object.fromEntries(plain.images.divisionHeroImages)
      : plain.images?.divisionHeroImages || {};
  const divisionImages =
    plain.images?.divisionImages instanceof Map
      ? Object.fromEntries(plain.images.divisionImages)
      : plain.images?.divisionImages || {};
  const industryImages =
    plain.images?.industryImages instanceof Map
      ? Object.fromEntries(plain.images.industryImages)
      : plain.images?.industryImages || {};
  const clientImages =
    plain.images?.clientImages instanceof Map
      ? Object.fromEntries(plain.images.clientImages)
      : plain.images?.clientImages || {};
  const leadershipImages =
    plain.images?.leadershipImages instanceof Map
      ? Object.fromEntries(plain.images.leadershipImages)
      : plain.images?.leadershipImages || {};
  const technologyImages =
    plain.images?.technologyImages instanceof Map
      ? Object.fromEntries(plain.images.technologyImages)
      : plain.images?.technologyImages || {};

  const rawContact = plain.contact || {};
  const isLegacyContact =
    !rawContact.email ||
    rawContact.email.includes('krodainfotech') ||
    (rawContact.phones || []).includes('7011331270') ||
    (rawContact.registeredOffice || '').includes('Gurgaon');

  return {
    contact: isLegacyContact
      ? structuredClone(DEFAULT_SETTINGS.contact)
      : {
        ...DEFAULT_SETTINGS.contact,
        ...rawContact,
        phones:
          Array.isArray(rawContact.phones) && rawContact.phones.length > 0
            ? rawContact.phones
            : DEFAULT_SETTINGS.contact.phones,
      },
    images: {
      ...DEFAULT_SETTINGS.images,
      ...(plain.images || {}),
      divisionHeroImages: {
        ...DEFAULT_SETTINGS.images.divisionHeroImages,
        ...divisionHeroImages,
      },
      divisionImages: {
        ...DEFAULT_SETTINGS.images.divisionImages,
        ...divisionImages,
      },
      industryImages: {
        ...DEFAULT_SETTINGS.images.industryImages,
        ...industryImages,
      },
      clientImages: {
        ...DEFAULT_SETTINGS.images.clientImages,
        ...clientImages,
      },
      leadershipImages: {
        ...DEFAULT_SETTINGS.images.leadershipImages,
        ...leadershipImages,
      },
      technologyImages: {
        ...DEFAULT_SETTINGS.images.technologyImages,
        ...technologyImages,
      },
    },
    customContent: {
      hiddenBuiltins: {
        industries: Array.isArray(plain.customContent?.hiddenBuiltins?.industries)
          ? plain.customContent.hiddenBuiltins.industries
          : [],
        technologies: Array.isArray(plain.customContent?.hiddenBuiltins?.technologies)
          ? plain.customContent.hiddenBuiltins.technologies
          : [],
        clients: Array.isArray(plain.customContent?.hiddenBuiltins?.clients)
          ? plain.customContent.hiddenBuiltins.clients
          : [],
        leadership: Array.isArray(plain.customContent?.hiddenBuiltins?.leadership)
          ? plain.customContent.hiddenBuiltins.leadership
          : [],
      },
      industries: Array.isArray(plain.customContent?.industries)
        ? plain.customContent.industries
        : [],
      technologies: Array.isArray(plain.customContent?.technologies)
        ? plain.customContent.technologies
        : [],
      clients: Array.isArray(plain.customContent?.clients)
        ? plain.customContent.clients
        : [],
      leadership: Array.isArray(plain.customContent?.leadership)
        ? plain.customContent.leadership
        : [],
      industryServices:
        plain.customContent?.industryServices && typeof plain.customContent.industryServices === 'object'
          ? plain.customContent.industryServices
          : {},
    },
    theme: {
      ...DEFAULT_SETTINGS.theme,
      ...(plain.theme || {}),
    },
  };
}

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Abhi MERN API',
    database: isDbConnected() ? 'mongodb' : 'in-memory-fallback',
    timestamp: new Date().toISOString(),
  });
});

// Admin Login (Externalized via ADMIN_PASSWORD environment variable)
router.post('/admin/login', loginLimiter, (req, res) => {
  if (!isAdminAuthConfigured()) {
    return res.status(503).json({
      success: false,
      message: 'Admin authentication is not configured. Set ADMIN_PASSWORD in server environment variables.',
    });
  }
  const { password } = req.body || {};
  if (!verifyAdminPassword(password)) {
    return res.status(401).json({ success: false, message: 'Invalid admin password.' });
  }
  const ttlMs = env.admin.sessionTtlHours * 60 * 60 * 1000;
  const token = createAdminToken(ttlMs);
  return res.json({ success: true, token, message: 'Admin authenticated.' });
});

router.post('/admin/logout', (req, res) => {
  const token = req.headers['x-admin-token'];
  if (token) revokedAdminTokens.add(token);
  return res.json({ success: true });
});

router.get('/admin/verify', requireAdmin, (_req, res) => {
  return res.json({ success: true, admin: true });
});

// Public Site Settings (Contact & Images)
router.get('/site-settings', async (_req, res) => {
  try {
    if (isDbConnected()) {
      let doc = await SiteSettings.findOne({ key: 'default' });
      if (!doc) {
        doc = await SiteSettings.create({ key: 'default', ...DEFAULT_SETTINGS });
      }
      return res.json({ success: true, settings: normalizeSettings(doc) });
    }
    return res.json({ success: true, settings: normalizeSettings(memoryStore.siteSettings) });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to load site settings', error: error.message });
  }
});

// Admin Update Site Settings (Contact, Images, Custom Cards & Theme)
router.put('/site-settings', requireAdmin, async (req, res) => {
  try {
    const { contact, images, customContent, theme } = req.body || {};
    if (isDbConnected()) {
      let doc = await SiteSettings.findOne({ key: 'default' });
      if (!doc) {
        doc = new SiteSettings({ key: 'default', ...DEFAULT_SETTINGS });
      }
      if (contact) {
        doc.contact = {
          ...doc.contact.toObject(),
          ...contact,
          phones: Array.isArray(contact.phones)
            ? contact.phones.filter(Boolean)
            : doc.contact.phones,
        };
      }
      if (images) {
        const currentDivHeroImages =
          doc.images?.divisionHeroImages instanceof Map
            ? Object.fromEntries(doc.images.divisionHeroImages)
            : doc.images?.divisionHeroImages || {};
        const currentDivImages =
          doc.images?.divisionImages instanceof Map
            ? Object.fromEntries(doc.images.divisionImages)
            : doc.images?.divisionImages || {};
        const currentIndImages =
          doc.images?.industryImages instanceof Map
            ? Object.fromEntries(doc.images.industryImages)
            : doc.images?.industryImages || {};
        const currentClientImages =
          doc.images?.clientImages instanceof Map
            ? Object.fromEntries(doc.images.clientImages)
            : doc.images?.clientImages || {};
        const currentLeadershipImages =
          doc.images?.leadershipImages instanceof Map
            ? Object.fromEntries(doc.images.leadershipImages)
            : doc.images?.leadershipImages || {};
        const currentTechImages =
          doc.images?.technologyImages instanceof Map
            ? Object.fromEntries(doc.images.technologyImages)
            : doc.images?.technologyImages || {};
        doc.images = {
          ...doc.images.toObject(),
          ...images,
          divisionHeroImages: {
            ...currentDivHeroImages,
            ...(images.divisionHeroImages || {}),
          },
          divisionImages: {
            ...currentDivImages,
            ...(images.divisionImages || {}),
          },
          industryImages: {
            ...currentIndImages,
            ...(images.industryImages || {}),
          },
          clientImages: {
            ...currentClientImages,
            ...(images.clientImages || {}),
          },
          leadershipImages: {
            ...currentLeadershipImages,
            ...(images.leadershipImages || {}),
          },
          technologyImages: {
            ...currentTechImages,
            ...(images.technologyImages || {}),
          },
        };
      }
      if (customContent) {
        doc.customContent = {
          hiddenBuiltins: {
            industries: Array.isArray(customContent.hiddenBuiltins?.industries)
              ? customContent.hiddenBuiltins.industries
              : doc.customContent?.hiddenBuiltins?.industries || [],
            technologies: Array.isArray(customContent.hiddenBuiltins?.technologies)
              ? customContent.hiddenBuiltins.technologies
              : doc.customContent?.hiddenBuiltins?.technologies || [],
            clients: Array.isArray(customContent.hiddenBuiltins?.clients)
              ? customContent.hiddenBuiltins.clients
              : doc.customContent?.hiddenBuiltins?.clients || [],
            leadership: Array.isArray(customContent.hiddenBuiltins?.leadership)
              ? customContent.hiddenBuiltins.leadership
              : doc.customContent?.hiddenBuiltins?.leadership || [],
          },
          industries: Array.isArray(customContent.industries)
            ? customContent.industries
            : doc.customContent?.industries || [],
          technologies: Array.isArray(customContent.technologies)
            ? customContent.technologies
            : doc.customContent?.technologies || [],
          clients: Array.isArray(customContent.clients)
            ? customContent.clients
            : doc.customContent?.clients || [],
          leadership: Array.isArray(customContent.leadership)
            ? customContent.leadership
            : doc.customContent?.leadership || [],
          industryServices:
            customContent.industryServices && typeof customContent.industryServices === 'object'
              ? customContent.industryServices
              : doc.customContent?.industryServices || {},
        };
      }
      if (customContent) {
        memoryStore.siteSettings.customContent = {
          industries: Array.isArray(customContent.industries)
            ? customContent.industries
            : memoryStore.siteSettings.customContent.industries,
          technologies: Array.isArray(customContent.technologies)
            ? customContent.technologies
            : memoryStore.siteSettings.customContent.technologies,
          clients: Array.isArray(customContent.clients)
            ? customContent.clients
            : memoryStore.siteSettings.customContent.clients,
        };
      }
      if (theme) {
        doc.theme = {
          ...(doc.theme ? doc.theme.toObject() : DEFAULT_SETTINGS.theme),
          ...theme,
        };
      }
      await doc.save();
      return res.json({
        success: true,
        message: 'Site settings updated in MongoDB.',
        settings: normalizeSettings(doc),
      });
    }

    if (contact) {
      memoryStore.siteSettings.contact = {
        ...memoryStore.siteSettings.contact,
        ...contact,
      };
    }
    if (images) {
      memoryStore.siteSettings.images = {
        ...memoryStore.siteSettings.images,
        ...images,
        divisionHeroImages: {
          ...memoryStore.siteSettings.images.divisionHeroImages,
          ...(images.divisionHeroImages || {}),
        },
        divisionImages: {
          ...memoryStore.siteSettings.images.divisionImages,
          ...(images.divisionImages || {}),
        },
        industryImages: {
          ...memoryStore.siteSettings.images.industryImages,
          ...(images.industryImages || {}),
        },
        clientImages: {
          ...memoryStore.siteSettings.images.clientImages,
          ...(images.clientImages || {}),
        },
        leadershipImages: {
          ...memoryStore.siteSettings.images.leadershipImages,
          ...(images.leadershipImages || {}),
        },
        technologyImages: {
          ...memoryStore.siteSettings.images.technologyImages,
          ...(images.technologyImages || {}),
        },
      };
    }
    if (customContent) {
      memoryStore.siteSettings.customContent = {
        hiddenBuiltins: {
          industries: Array.isArray(customContent.hiddenBuiltins?.industries)
            ? customContent.hiddenBuiltins.industries
            : memoryStore.siteSettings.customContent.hiddenBuiltins.industries,
          technologies: Array.isArray(customContent.hiddenBuiltins?.technologies)
            ? customContent.hiddenBuiltins.technologies
            : memoryStore.siteSettings.customContent.hiddenBuiltins.technologies,
          clients: Array.isArray(customContent.hiddenBuiltins?.clients)
            ? customContent.hiddenBuiltins.clients
            : memoryStore.siteSettings.customContent.hiddenBuiltins.clients,
          leadership: Array.isArray(customContent.hiddenBuiltins?.leadership)
            ? customContent.hiddenBuiltins.leadership
            : memoryStore.siteSettings.customContent.hiddenBuiltins.leadership,
        },
        industries: Array.isArray(customContent.industries)
          ? customContent.industries
          : memoryStore.siteSettings.customContent.industries,
        technologies: Array.isArray(customContent.technologies)
          ? customContent.technologies
          : memoryStore.siteSettings.customContent.technologies,
        clients: Array.isArray(customContent.clients)
          ? customContent.clients
          : memoryStore.siteSettings.customContent.clients,
        leadership: Array.isArray(customContent.leadership)
          ? customContent.leadership
          : memoryStore.siteSettings.customContent.leadership,
        industryServices:
          customContent.industryServices && typeof customContent.industryServices === 'object'
            ? customContent.industryServices
            : memoryStore.siteSettings.customContent.industryServices || {},
      };
    }
    if (theme) {
      memoryStore.siteSettings.theme = {
        ...memoryStore.siteSettings.theme,
        ...theme,
      };
    }
    return res.json({
      success: true,
      message: 'Site settings updated (local session store).',
      settings: normalizeSettings(memoryStore.siteSettings),
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update site settings', error: error.message });
  }
});

// Serve uploaded images stored in MongoDB (or in-memory fallback)
router.get('/media/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected() && mongoose.Types.ObjectId.isValid(id)) {
      const img = await UploadedImage.findById(id);
      if (!img) {
        return res.status(404).send('Image not found');
      }
      res.set('Content-Type', img.contentType);
      res.set('X-Content-Type-Options', 'nosniff');
      res.set('Content-Security-Policy', "default-src 'none'; img-src 'self'; sandbox");
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
      return res.send(img.data);
    }

    const memImg = memoryStore.media.get(id);
    if (!memImg) {
      return res.status(404).send('Image not found');
    }
    res.set('Content-Type', memImg.contentType);
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Content-Security-Policy', "default-src 'none'; img-src 'self'; sandbox");
    return res.send(memImg.data);
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to load image', error: error.message });
  }
});

// Admin Image Upload (stores in MongoDB so it works on Vercel/serverless read-only filesystems)
router.post('/admin/upload-image', requireAdmin, async (req, res) => {
  try {
    const { dataUrl, fileName } = req.body || {};
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      return res.status(400).json({ success: false, message: 'Invalid image payload.' });
    }
    const matches = dataUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,(.+)$/i);
    if (!matches) {
      return res.status(400).json({ success: false, message: 'Unsupported image format. Use PNG, JPG, WEBP, or GIF.' });
    }

    const contentType = matches[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : matches[1].toLowerCase();
    const buffer = Buffer.from(matches[2], 'base64');
    if (!buffer.length || buffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({ success: false, message: 'Image must be non-empty and under 5 MB.' });
    }
    const cleanName = (fileName || 'abhi-image')
      .replace(/[^a-zA-Z0-9._-]/g, '-')
      .slice(0, 60);

    if (isDbConnected()) {
      const saved = await UploadedImage.create({
        fileName: cleanName,
        contentType,
        data: buffer,
      });
      return res.status(201).json({
        success: true,
        url: `/api/media/${saved._id}`,
      });
    }

    const memId = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    memoryStore.media.set(memId, { contentType, data: buffer });
    return res.status(201).json({
      success: true,
      url: `/api/media/${memId}`,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to upload image', error: error.message });
  }
});

// Admin Submissions Overview
router.get('/admin/submissions', requireAdmin, async (_req, res) => {
  try {
    if (isDbConnected()) {
      const [enquiries, applications, fraudReports, grievances] = await Promise.all([
        Enquiry.find().sort({ createdAt: -1 }).limit(100),
        CareerApplication.find().sort({ createdAt: -1 }).limit(100),
        FraudReport.find().sort({ createdAt: -1 }).limit(100),
        Grievance.find().sort({ createdAt: -1 }).limit(100),
      ]);
      return res.json({ success: true, enquiries, applications, fraudReports, grievances });
    }
    return res.json({
      success: true,
      enquiries: memoryStore.enquiries,
      applications: memoryStore.applications,
      fraudReports: memoryStore.fraudReports,
      grievances: memoryStore.grievances,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to load submissions', error: error.message });
  }
});

const SUBMISSION_MODELS = {
  enquiries: { model: Enquiry, key: 'enquiries' },
  applications: { model: CareerApplication, key: 'applications' },
  fraudReports: { model: FraudReport, key: 'fraudReports' },
  grievances: { model: Grievance, key: 'grievances' },
};

const ALLOWED_STATUSES = new Set(['new', 'pending', 'working', 'solved']);

// Admin Update Submission Status
router.patch('/admin/submissions/:type/:id/status', requireAdmin, async (req, res) => {
  try {
    const { type, id } = req.params;
    const { status } = req.body || {};

    if (!SUBMISSION_MODELS[type]) {
      return res.status(400).json({ success: false, message: 'Invalid submission type.' });
    }
    if (!ALLOWED_STATUSES.has(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Allowed: new, pending, working, solved.',
      });
    }

    const { model, key } = SUBMISSION_MODELS[type];

    if (isDbConnected()) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ success: false, message: 'Invalid submission ID.' });
      }
      const updated = await model.findByIdAndUpdate(id, { status }, { new: true });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Submission not found.' });
      }
      return res.json({ success: true, item: updated });
    }

    const list = memoryStore[key];
    const target = list.find((entry) => entry._id === id);
    if (!target) {
      return res.status(404).json({ success: false, message: 'Submission not found.' });
    }
    target.status = status;
    return res.json({ success: true, item: target });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update status', error: error.message });
  }
});

// 10 - Careers: Job Openings
router.get('/careers/jobs', async (_req, res) => {
  try {
    if (isDbConnected()) {
      const count = await JobOpening.countDocuments();
      if (count === 0) {
        const seedDocs = defaultJobs.map(({ _id, ...rest }) => rest);
        await JobOpening.insertMany(seedDocs);
      }
      const jobs = await JobOpening.find({ isActive: true }).sort({ createdAt: -1 });
      return res.json({ success: true, source: 'mongodb', jobs });
    }
    return res.json({ success: true, source: 'in-memory-fallback', jobs: memoryStore.jobs });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to load job openings', error: error.message });
  }
});

// Admin Create Career Job Opening
router.post('/admin/jobs', requireAdmin, async (req, res) => {
  try {
    const { title, department, location, employmentType, experience, summary } = req.body || {};
    if (!title || !department || !location || !summary) {
      return res.status(400).json({
        success: false,
        message: 'Title, department, location, and summary are required.',
      });
    }

    if (isDbConnected()) {
      const job = await JobOpening.create({
        title,
        department,
        location,
        employmentType: employmentType || 'Full-time',
        experience: experience || '1-3 years',
        summary,
        isActive: true,
      });
      return res.status(201).json({ success: true, job });
    }

    const memJob = {
      _id: `job-${Date.now()}`,
      title,
      department,
      location,
      employmentType: employmentType || 'Full-time',
      experience: experience || '1-3 years',
      summary,
      isActive: true,
    };
    memoryStore.jobs.unshift(memJob);
    return res.status(201).json({ success: true, job: memJob });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to create job opening', error: error.message });
  }
});

// Admin Delete Career Job Opening
router.delete('/admin/jobs/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ success: false, message: 'Invalid job ID.' });
      }
      const deleted = await JobOpening.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Job opening not found.' });
      }
      return res.json({ success: true });
    }

    const before = memoryStore.jobs.length;
    memoryStore.jobs = memoryStore.jobs.filter((j) => j._id !== id);
    if (memoryStore.jobs.length === before) {
      return res.status(404).json({ success: false, message: 'Job opening not found.' });
    }
    return res.json({ success: true });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete job opening', error: error.message });
  }
});

// 10 - Careers: Apply Now
router.post('/careers/apply', publicFormLimiter, async (req, res) => {
  try {
    const { fullName, email, phone, city, roleApplied, experienceYears, portfolioOrResumeLink, notes } = req.body;
    if (!fullName || !email || !phone || !city || !roleApplied) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    if (isDbConnected()) {
      const application = await CareerApplication.create({
        fullName,
        email,
        phone,
        city,
        roleApplied,
        experienceYears,
        portfolioOrResumeLink,
        notes,
      });
      return res.status(201).json({
        success: true,
        message: 'Application submitted successfully. Our HR team will review your profile.',
        referenceId: application._id,
      });
    }

    const record = {
      _id: `APP-${Date.now()}`,
      fullName,
      email,
      phone,
      city,
      roleApplied,
      experienceYears,
      portfolioOrResumeLink,
      notes,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    memoryStore.applications.push(record);
    return res.status(201).json({
      success: true,
      message: 'Application submitted successfully (local session store).',
      referenceId: record._id,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to submit application', error: error.message });
  }
});

// 11 & 12 - Contact Us & Request a Quote
router.post('/enquiries', publicFormLimiter, async (req, res) => {
  try {
    const { type, name, company, email, phone, serviceDivision, subService, cityOrStates, monthlyVolume, message, consent } = req.body;
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, phone, and message are required.' });
    }

    if (isDbConnected()) {
      const enquiry = await Enquiry.create({
        type: type === 'contact' ? 'contact' : 'quote',
        name,
        company,
        email,
        phone,
        serviceDivision,
        subService,
        cityOrStates,
        monthlyVolume,
        message,
        consent: Boolean(consent),
      });
      return res.status(201).json({
        success: true,
        message: 'Thank you. Your enquiry has been received by Abhi.',
        referenceId: enquiry._id,
      });
    }

    const record = {
      _id: `ENQ-${Date.now()}`,
      type: type === 'contact' ? 'contact' : 'quote',
      name,
      company,
      email,
      phone,
      serviceDivision,
      subService,
      cityOrStates,
      monthlyVolume,
      message,
      consent: Boolean(consent),
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    memoryStore.enquiries.push(record);
    return res.status(201).json({
      success: true,
      message: 'Thank you. Your enquiry has been received (local session store).',
      referenceId: record._id,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to submit enquiry', error: error.message });
  }
});

// Report Fraud
router.post('/fraud-reports', publicFormLimiter, async (req, res) => {
  try {
    const { reporterName, phone, email, cityOrPinCode, visitDate, executiveNameOrId, description } = req.body;
    if (!reporterName || !phone || !cityOrPinCode || !description) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    if (isDbConnected()) {
      const report = await FraudReport.create({
        reporterName,
        phone,
        email,
        cityOrPinCode,
        visitDate,
        executiveNameOrId,
        description,
      });
      return res.status(201).json({
        success: true,
        message: 'Fraud report logged. Our Risk & Compliance team will investigate promptly.',
        referenceId: report._id,
      });
    }

    const record = {
      _id: `FRD-${Date.now()}`,
      reporterName,
      phone,
      email,
      cityOrPinCode,
      visitDate,
      executiveNameOrId,
      description,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    memoryStore.fraudReports.push(record);
    return res.status(201).json({
      success: true,
      message: 'Fraud report logged (local session store).',
      referenceId: record._id,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to log fraud report', error: error.message });
  }
});

// Grievances
router.post('/grievances', publicFormLimiter, async (req, res) => {
  try {
    const { name, email, phone, category, referenceNumber, details } = req.body;
    if (!name || !email || !phone || !category || !details) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    if (isDbConnected()) {
      const grievance = await Grievance.create({
        name,
        email,
        phone,
        category,
        referenceNumber,
        details,
      });
      return res.status(201).json({
        success: true,
        message: 'Grievance registered. Our Grievance Officer will respond.',
        referenceId: grievance._id,
      });
    }

    const record = {
      _id: `GRV-${Date.now()}`,
      name,
      email,
      phone,
      category,
      referenceNumber,
      details,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    memoryStore.grievances.push(record);
    return res.status(201).json({
      success: true,
      message: 'Grievance registered (local session store).',
      referenceId: record._id,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to register grievance', error: error.message });
  }
});

module.exports = router;
