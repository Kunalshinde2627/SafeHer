const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  mobile: { type: String, required: true, trim: true },
  email: { type: String, trim: true, lowercase: true },
  relationship: { type: String, required: true, trim: true },
  priority: { type: Number, default: 1, min: 1, max: 10 },
  isPrimary: { type: Boolean, default: false }
}, { timestamps: true });

contactSchema.index({ userId: 1 });

module.exports = mongoose.model('Contact', contactSchema);
