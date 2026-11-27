const express = require('express');
const router = express.Router();
const { getNearbyHospitals } = require('../controllers/hospitalController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getNearbyHospitals);

module.exports = router;
