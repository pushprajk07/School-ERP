const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const settingController = require('../controllers/settingController');

// Setting routes
router.get('/settings', protect, settingController.getAllSettings);
router.post('/settings', protect, settingController.createSetting);
router.put('/settings/:id', protect, settingController.updateSetting);
router.delete('/settings/:id', protect, settingController.deleteSetting);

module.exports = router;
