const express = require('express');
const router = express.Router();
const { getNearbyPolice } = require('../controllers/policeController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getNearbyPolice);

module.exports = router;
