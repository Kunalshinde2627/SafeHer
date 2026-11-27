const User = require('../models/User');
const Contact = require('../models/Contact');
const Alert = require('../models/Alert');
const Incident = require('../models/Incident');

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { name, mobile, address, bloodGroup, dateOfBirth, emergencyMedicalInfo } = req.body;
    const updateData = { name, mobile, address, bloodGroup, dateOfBirth, emergencyMedicalInfo };
    if (req.file) updateData.profilePhoto = `/uploads/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(req.user._id, updateData, { new: true, runValidators: true });
    res.json({ success: true, message: 'Profile updated successfully', data: user });
  } catch (error) {
    next(error);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.matchPassword(currentPassword))) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: 'Password changed successfully' });
  } catch (error) {
    next(error);
  }
};

const getSafetyStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const contactCount = await Contact.countDocuments({ userId: req.user._id });
    const recentAlert = await Alert.findOne({ userId: req.user._id }).sort({ createdAt: -1 });

    let score = 0;
    const suggestions = [];

    if (user.name && user.mobile && user.address) { score += 25; } else { suggestions.push('Complete your profile'); }
    if (contactCount >= 2) { score += 25; } else if (contactCount === 1) { score += 15; suggestions.push('Add more emergency contacts'); } else { suggestions.push('Add emergency contacts'); }
    if (user.bloodGroup) { score += 15; } else { suggestions.push('Add your blood group'); }
    if (user.emergencyMedicalInfo) { score += 10; } else { suggestions.push('Add emergency medical information'); }
    if (contactCount > 0) score += 25;

    res.json({ success: true, data: { score, suggestions, contactCount, hasRecentAlert: !!recentAlert } });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile, changePassword, getSafetyStatus };
