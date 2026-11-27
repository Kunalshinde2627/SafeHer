const mongoose = require('mongoose');

const checkInSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  latitude: { type: Number },
  longitude: { type: Number },
  address: { type: String },
  status: { type: String, enum: ['Safe', 'Unsafe'], default: 'Safe' },
  sharedWithContacts: { type: Boolean, default: false }
}, { timestamps: true });

checkInSchema.index({ userId: 1 });

module.exports = mongoose.model('CheckIn', checkInSchema);
