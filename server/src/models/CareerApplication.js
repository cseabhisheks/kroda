const mongoose = require('mongoose');

const careerApplicationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    roleApplied: { type: String, required: true, trim: true },
    experienceYears: { type: String, trim: true, default: '' },
    portfolioOrResumeLink: { type: String, trim: true, default: '' },
    notes: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['new', 'pending', 'working', 'solved'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CareerApplication', careerApplicationSchema);
