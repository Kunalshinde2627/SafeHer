const express = require('express');
const router = express.Router();
const { createIncident, getIncidents, getIncidentById, updateIncident } = require('../controllers/incidentController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/', protect, upload.single('photo'), createIncident);
router.get('/', protect, getIncidents);
router.get('/:id', protect, getIncidentById);
router.put('/:id', protect, updateIncident);

module.exports = router;
