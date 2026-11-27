const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  accuracy: { type: Number },
  address: { type: String },
  mapUrl: { type: String },
  status: { type: String, enum: ['Active', 'Resolved', 'Cancelled'], default: 'Active' },
  notificationStatus: {
    email: { type: String, enum: ['Sent', 'Failed', 'Pending'], default: 'Pending' },
    sms: { type: String, enum: ['Sent', 'Failed', 'Pending', 'Skipped'], default: 'Skipped' }
  },
  resolvedAt: { type: Date },
  cancelledAt: { type: Date }
}, { timestamps: true });

alertSchema.index({ userId: 1 });
alertSchema.index({ createdAt: -1 });
alertSchema.index({ status: 1 });

module.exports = mongoose.model('Alert', alertSchema);
