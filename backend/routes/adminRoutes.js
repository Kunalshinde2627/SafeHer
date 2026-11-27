const express = require('express');
const router = express.Router();
const {
  adminLogin, getDashboard, getUsers, getUserById, toggleUserStatus,
  getAllAlerts, adminResolveAlert, getAllIncidents, updateIncidentStatus, deleteIncident
} = require('../controllers/adminController');
const { adminProtect } = require('../middleware/adminMiddleware');

router.post('/login', adminLogin);
router.get('/dashboard', adminProtect, getDashboard);
router.get('/users', adminProtect, getUsers);
router.get('/users/:id', adminProtect, getUserById);
router.put('/users/:id/toggle', adminProtect, toggleUserStatus);
router.get('/alerts', adminProtect, getAllAlerts);
router.put('/alerts/:id/resolve', adminProtect, adminResolveAlert);
router.get('/incidents', adminProtect, getAllIncidents);
router.put('/incidents/:id/status', adminProtect, updateIncidentStatus);
router.delete('/incidents/:id', adminProtect, deleteIncident);

module.exports = router;
