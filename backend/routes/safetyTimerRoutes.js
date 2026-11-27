const express = require('express');
const router = express.Router();
const { createTimer, updateTimer, getActiveTimer } = require('../controllers/safetyTimerController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createTimer);
router.get('/active', protect, getActiveTimer);
router.put('/:id', protect, updateTimer);

module.exports = router;
