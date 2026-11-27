const mongoose = require('mongoose');

const safetyTimerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  duration: { type: Number, required: true },
  destination: { type: String },
  status: { type: String, enum: ['Active', 'Completed', 'Expired', 'Cancelled'], default: 'Active' },
  expiresAt: { type: Date, required: true },
  respondedAt: { type: Date }
}, { timestamps: true });

safetyTimerSchema.index({ userId: 1 });

module.exports = mongoose.model('SafetyTimer', safetyTimerSchema);
