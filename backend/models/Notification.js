const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  alertId: { type: mongoose.Schema.Types.ObjectId, ref: 'Alert' },
  type: { type: String, enum: ['Email', 'SMS'], required: true },
  recipient: { type: String, required: true },
  status: { type: String, enum: ['Sent', 'Failed', 'Pending'], default: 'Pending' },
  errorMessage: { type: String },
  sentAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
