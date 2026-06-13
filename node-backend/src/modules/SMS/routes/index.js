const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const smsController = require('../controllers/smsController');

// SMS routes
router.get('/sms', protect, smsController.getAllSMS);
router.post('/sms', protect, smsController.createSMS);
router.put('/sms/:id', protect, smsController.updateSMS);
router.delete('/sms/:id', protect, smsController.deleteSMS);

module.exports = router;
