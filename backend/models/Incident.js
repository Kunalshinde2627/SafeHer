const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: {
    type: String,
    required: true,
    enum: ['Harassment', 'Stalking', 'Threat', 'Unsafe Location', 'Domestic Safety', 'Online Harassment', 'Theft', 'Other']
  },
  description: { type: String, required: true },
  photo: { type: String },
  latitude: { type: Number },
  longitude: { type: Number },
  address: { type: String },
  severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
  status: {
    type: String,
    enum: ['Pending', 'Under Review', 'Investigating', 'Resolved', 'Closed'],
    default: 'Pending'
  },
  incidentDate: { type: Date, default: Date.now }
}, { timestamps: true });

incidentSchema.index({ userId: 1 });
incidentSchema.index({ status: 1 });
incidentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Incident', incidentSchema);
