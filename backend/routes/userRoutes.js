const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, changePassword, getSafetyStatus } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, upload.single('profilePhoto'), updateProfile);
router.put('/change-password', protect, changePassword);
router.get('/safety-status', protect, getSafetyStatus);

module.exports = router;
