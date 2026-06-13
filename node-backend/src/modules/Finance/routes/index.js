const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const feeController = require('../controllers/feeController');

// Fee routes
router.get('/fees', protect, feeController.getAllFees);
router.get('/fees/student/:studentId', protect, feeController.getFeesByStudent);
router.post('/fees', protect, feeController.createFee);
router.put('/fees/:id', protect, feeController.updateFee);
router.delete('/fees/:id', protect, feeController.deleteFee);

module.exports = router;
