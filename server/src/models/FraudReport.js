const mongoose = require('mongoose');

const fraudReportSchema = new mongoose.Schema(
  {
    reporterName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: '' },
    cityOrPinCode: { type: String, required: true, trim: true },
    visitDate: { type: String, trim: true, default: '' },
    executiveNameOrId: { type: String, trim: true, default: '' },
    description: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['new', 'pending', 'working', 'solved'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FraudReport', fraudReportSchema);
