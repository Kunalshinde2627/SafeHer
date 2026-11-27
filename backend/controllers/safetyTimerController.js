const SafetyTimer = require('../models/SafetyTimer');

const createTimer = async (req, res, next) => {
  try {
    const { duration, destination } = req.body;
    if (!duration) return res.status(400).json({ success: false, message: 'Duration is required' });

    await SafetyTimer.updateMany({ userId: req.user._id, status: 'Active' }, { status: 'Cancelled' });

    const expiresAt = new Date(Date.now() + duration * 60 * 1000);
    const timer = await SafetyTimer.create({ userId: req.user._id, duration, destination, expiresAt });
    res.status(201).json({ success: true, message: 'Safety timer started', data: timer });
  } catch (error) {
    next(error);
  }
};

const updateTimer = async (req, res, next) => {
  try {
    const { status } = req.body;
    const timer = await SafetyTimer.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { status, respondedAt: new Date() },
      { new: true }
    );
    if (!timer) return res.status(404).json({ success: false, message: 'Timer not found' });
    res.json({ success: true, message: 'Timer updated', data: timer });
  } catch (error) {
    next(error);
  }
};

const getActiveTimer = async (req, res, next) => {
  try {
    const timer = await SafetyTimer.findOne({ userId: req.user._id, status: 'Active' }).sort({ createdAt: -1 });
    res.json({ success: true, data: timer });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTimer, updateTimer, getActiveTimer };
