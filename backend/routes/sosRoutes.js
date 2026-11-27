const express = require('express');
const router = express.Router();
const { triggerSOS, getAlerts, getAlertById, resolveAlert, cancelAlert, getActiveAlert } = require('../controllers/sosController');
const { protect } = require('../middleware/authMiddleware');
const { sosLimiter } = require('../middleware/rateLimitMiddleware');

router.post('/', protect, sosLimiter, triggerSOS);
router.get('/', protect, getAlerts);
router.get('/active', protect, getActiveAlert);
router.get('/:id', protect, getAlertById);
router.put('/:id/resolve', protect, resolveAlert);
router.put('/:id/cancel', protect, cancelAlert);

module.exports = router;
