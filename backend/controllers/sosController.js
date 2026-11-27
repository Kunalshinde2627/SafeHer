const Alert = require('../models/Alert');
const Contact = require('../models/Contact');
const { sendSOSNotifications } = require('../services/notificationService');

const triggerSOS = async (req, res, next) => {
  try {
    const { latitude, longitude, accuracy, address } = req.body;
    if (!latitude || !longitude) {
      return res.status(400).json({ success: false, message: 'Location coordinates are required' });
    }

    const mapUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
    const alert = await Alert.create({
      userId: req.user._id,
      latitude,
      longitude,
      accuracy,
      address,
      mapUrl,
      status: 'Active'
    });

    const contacts = await Contact.find({ userId: req.user._id });
    let notificationResults = { email: [], sms: [] };

    if (contacts.length > 0) {
      try {
        notificationResults = await sendSOSNotifications(req.user, alert, contacts);
        const emailSent = notificationResults.email.some(r => r.status === 'Sent');
        alert.notificationStatus.email = emailSent ? 'Sent' : 'Failed';
        await alert.save();
      } catch (notifError) {
        console.error('Notification error (non-critical):', notifError.message);
        alert.notificationStatus.email = 'Failed';
        await alert.save();
      }
    }

    res.status(201).json({
      success: true,
      message: '🚨 SOS Alert Sent Successfully',
      data: { alert, notifications: notificationResults, contactsNotified: contacts.length }
    });
  } catch (error) {
    next(error);
  }
};

const getAlerts = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = { userId: req.user._id };
    if (status && status !== 'All') filter.status = status;
    const alerts = await Alert.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: alerts });
  } catch (error) {
    next(error);
  }
};

const getAlertById = async (req, res, next) => {
  try {
    const alert = await Alert.findOne({ _id: req.params.id, userId: req.user._id });
    if (!alert) return res.status(404).json({ success: false, message: 'Alert not found' });
    res.json({ success: true, data: alert });
  } catch (error) {
    next(error);
  }
};

const resolveAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id, status: 'Active' },
      { status: 'Resolved', resolvedAt: new Date() },
      { new: true }
    );
    if (!alert) return res.status(404).json({ success: false, message: 'Active alert not found' });
    res.json({ success: true, message: 'Alert resolved', data: alert });
  } catch (error) {
    next(error);
  }
};

const cancelAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id, status: 'Active' },
      { status: 'Cancelled', cancelledAt: new Date() },
      { new: true }
    );
    if (!alert) return res.status(404).json({ success: false, message: 'Active alert not found' });
    res.json({ success: true, message: 'Alert cancelled', data: alert });
  } catch (error) {
    next(error);
  }
};

const getActiveAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findOne({ userId: req.user._id, status: 'Active' }).sort({ createdAt: -1 });
    res.json({ success: true, data: alert });
  } catch (error) {
    next(error);
  }
};

module.exports = { triggerSOS, getAlerts, getAlertById, resolveAlert, cancelAlert, getActiveAlert };
