const express = require('express');
const mongoose = require('mongoose');
const Enquiry = require('../models/Enquiry');
const JobOpening = require('../models/JobOpening');
const CareerApplication = require('../models/CareerApplication');
const FraudReport = require('../models/FraudReport');
const Grievance = require('../models/Grievance');
const defaultJobs = require('../data/seedJobs');

const router = express.Router();

// In-memory fallback store used only if MongoDB is not running locally
const memoryStore = {
  enquiries: [],
  applications: [],
  fraudReports: [],
  grievances: [],
};

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Kroda Infotech MERN API',
    database: isDbConnected() ? 'mongodb' : 'in-memory-fallback',
    timestamp: new Date().toISOString(),
  });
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
    return res.json({ success: true, source: 'in-memory-fallback', jobs: defaultJobs });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to load job openings', error: error.message });
  }
});

// 10 - Careers: Apply Now
router.post('/careers/apply', async (req, res) => {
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
router.post('/enquiries', async (req, res) => {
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
        message: 'Thank you. Your enquiry has been received by Kroda Infotech.',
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
router.post('/fraud-reports', async (req, res) => {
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
router.post('/grievances', async (req, res) => {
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
