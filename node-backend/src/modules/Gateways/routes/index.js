const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const gatewayController = require('../controllers/gatewayController');
const razorpayController = require('../controllers/razorpayController');
const stripeController = require('../controllers/stripeController');

// Standard gateway settings CRUD (Protected)
router.get('/gateways', protect, gatewayController.getAllGateways);
router.post('/gateways', protect, gatewayController.createGateway);
router.put('/gateways/:id', protect, gatewayController.updateGateway);
router.delete('/gateways/:id', protect, gatewayController.deleteGateway);

// Razorpay active payment endpoints (Protected)
router.post('/razorpay/create-order', protect, razorpayController.createOrder);
router.post('/razorpay/verify-payment', protect, razorpayController.verifyPayment);

// Stripe active payment endpoints
router.post('/stripe/create-intent', protect, stripeController.createPaymentIntent);
router.post('/stripe/webhook', stripeController.stripeWebhook); // Webhooks must be public for Stripe verification

module.exports = router;
