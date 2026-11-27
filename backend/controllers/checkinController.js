const CheckIn = require('../models/CheckIn');
const Contact = require('../models/Contact');
const { sendCheckInEmail } = require('../services/emailService');

const createCheckIn = async (req, res, next) => {
  try {
    const { latitude, longitude, address, sharedWithContacts } = req.body;
    const checkIn = await CheckIn.create({
      userId: req.user._id, latitude, longitude, address, sharedWithContacts, status: 'Safe'
    });

    if (sharedWithContacts) {
      const contacts = await Contact.find({ userId: req.user._id, email: { $exists: true, $ne: '' } });
      for (const contact of contacts) {
        try { await sendCheckInEmail(contact, req.user, checkIn); } catch (e) { /* non-critical */ }
      }
    }

    res.status(201).json({ success: true, message: '💚 Safety check-in recorded', data: checkIn });
  } catch (error) {
    next(error);
  }
};

const getCheckIns = async (req, res, next) => {
  try {
    const checkIns = await CheckIn.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(20);
    res.json({ success: true, data: checkIns });
  } catch (error) {
    next(error);
  }
};

module.exports = { createCheckIn, getCheckIns };
