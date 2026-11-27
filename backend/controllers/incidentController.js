const Incident = require('../models/Incident');

const createIncident = async (req, res, next) => {
  try {
    const { type, description, latitude, longitude, address, severity, incidentDate } = req.body;
    if (!type || !description) {
      return res.status(400).json({ success: false, message: 'Type and description are required' });
    }
    const incidentData = {
      userId: req.user._id, type, description, latitude, longitude, address, severity, incidentDate
    };
    if (req.file) incidentData.photo = `/uploads/${req.file.filename}`;

    const incident = await Incident.create(incidentData);
    res.status(201).json({ success: true, message: 'Incident reported successfully', data: incident });
  } catch (error) {
    next(error);
  }
};

const getIncidents = async (req, res, next) => {
  try {
    const incidents = await Incident.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: incidents });
  } catch (error) {
    next(error);
  }
};

const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findOne({ _id: req.params.id, userId: req.user._id });
    if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
    res.json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
};

const updateIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
    res.json({ success: true, message: 'Incident updated', data: incident });
  } catch (error) {
    next(error);
  }
};

module.exports = { createIncident, getIncidents, getIncidentById, updateIncident };
