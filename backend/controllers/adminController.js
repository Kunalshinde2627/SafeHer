const Admin = require('../models/Admin');
const User = require('../models/User');
const Alert = require('../models/Alert');
const Incident = require('../models/Incident');
const generateToken = require('../utils/generateToken');

const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }
    const token = generateToken(admin._id, 'admin');
    res.json({
      success: true,
      message: 'Admin login successful',
      data: { token, admin: { _id: admin._id, name: admin.name, email: admin.email, role: admin.role } }
    });
  } catch (error) {
    next(error);
  }
};

const getDashboard = async (req, res, next) => {
  try {
    const [totalUsers, totalAlerts, activeAlerts, totalIncidents, pendingIncidents, resolvedIncidents] = await Promise.all([
      User.countDocuments(),
      Alert.countDocuments(),
      Alert.countDocuments({ status: 'Active' }),
      Incident.countDocuments(),
      Incident.countDocuments({ status: 'Pending' }),
      Incident.countDocuments({ status: 'Resolved' })
    ]);

    const recentAlerts = await Alert.find({ status: 'Active' }).populate('userId', 'name email mobile').sort({ createdAt: -1 }).limit(5);
    const recentIncidents = await Incident.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(5);

    res.json({
      success: true,
      data: { totalUsers, totalAlerts, activeAlerts, totalIncidents, pendingIncidents, resolvedIncidents, recentAlerts, recentIncidents }
    });
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}`, data: user });
  } catch (error) {
    next(error);
  }
};

const getAllAlerts = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status && status !== 'All' ? { status } : {};
    const alerts = await Alert.find(filter).populate('userId', 'name email mobile').sort({ createdAt: -1 });
    res.json({ success: true, data: alerts });
  } catch (error) {
    next(error);
  }
};

const adminResolveAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { status: 'Resolved', resolvedAt: new Date() },
      { new: true }
    ).populate('userId', 'name email');
    if (!alert) return res.status(404).json({ success: false, message: 'Alert not found' });
    res.json({ success: true, message: 'Alert resolved by admin', data: alert });
  } catch (error) {
    next(error);
  }
};

const getAllIncidents = async (req, res, next) => {
  try {
    const incidents = await Incident.find().populate('userId', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, data: incidents });
  } catch (error) {
    next(error);
  }
};

const updateIncidentStatus = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    ).populate('userId', 'name email');
    if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
    res.json({ success: true, message: 'Incident status updated', data: incident });
  } catch (error) {
    next(error);
  }
};

const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
    res.json({ success: true, message: 'Incident deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { adminLogin, getDashboard, getUsers, getUserById, toggleUserStatus, getAllAlerts, adminResolveAlert, getAllIncidents, updateIncidentStatus, deleteIncident };
