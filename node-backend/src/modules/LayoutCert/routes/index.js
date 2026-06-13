const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const certificateController = require('../controllers/certificateController');

// Certificate routes
router.get('/certificates', protect, certificateController.getAllCertificates);
router.post('/certificates', protect, certificateController.createCertificate);
router.put('/certificates/:id', protect, certificateController.updateCertificate);
router.delete('/certificates/:id', protect, certificateController.deleteCertificate);

module.exports = router;
