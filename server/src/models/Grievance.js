const mongoose = require('mongoose');

const grievanceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    referenceNumber: { type: String, trim: true, default: '' },
    details: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['new', 'pending', 'working', 'solved'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Grievance', grievanceSchema);
