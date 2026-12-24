const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['contact', 'quote'],
      default: 'quote',
    },
    name: { type: String, required: true, trim: true },
    company: { type: String, trim: true, default: '' },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    serviceDivision: { type: String, trim: true, default: 'General Enquiry' },
    subService: { type: String, trim: true, default: '' },
    cityOrStates: { type: String, trim: true, default: '' },
    monthlyVolume: { type: String, trim: true, default: '' },
    message: { type: String, required: true, trim: true },
    consent: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ['new', 'pending', 'working', 'solved'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
