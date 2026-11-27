const express = require('express');
const router = express.Router();
const { createCheckIn, getCheckIns } = require('../controllers/checkinController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createCheckIn);
router.get('/', protect, getCheckIns);

module.exports = router;
