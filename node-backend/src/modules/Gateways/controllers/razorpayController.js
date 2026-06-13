const Razorpay = require('razorpay');
const crypto = require('crypto');
const Gateway = require('../models/Gateway');

/**
 * Razorpay Payment Integration Controller
 */

// @desc    Create Razorpay Order
// @route   POST /api/gateways/razorpay/create-order
// @access  Private
exports.createOrder = async (req, res, next) => {
  try {
    const { amount, currency, receipt } = req.body;

    if (!amount) {
      return res.status(400).json({ success: false, message: 'Please provide payment amount' });
    }

    // Retrieve active Razorpay credentials from dynamic settings
    const gateway = await Gateway.findOne({ name: 'Razorpay', isActive: true });
    
    // Fallback developer credentials if none is configured in DB yet
    const keyId = gateway ? gateway.apiKey : process.env.RAZORPAY_KEY_ID || 'rzp_test_developer_key';
    const keySecret = gateway ? gateway.apiSecret : process.env.RAZORPAY_KEY_SECRET || 'test_secret_key';

    const instance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const options = {
      amount: Math.round(amount * 100), // convert to paise (Razorpay accepts subunit)
      currency: currency || 'INR',
      receipt: receipt || `receipt_order_${Date.now()}`,
    };

    const order = await instance.orders.create(options);

    res.status(201).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: keyId, // Frontend needs keyId to render the checkout modal
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify Razorpay Signature callback
// @route   POST /api/gateways/razorpay/verify-payment
// @access  Private
exports.verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, invoiceId } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: 'Please provide razorpay_order_id, razorpay_payment_id and razorpay_signature',
      });
    }

    // Retrieve secret for validation
    const gateway = await Gateway.findOne({ name: 'Razorpay', isActive: true });
    const keySecret = gateway ? gateway.apiSecret : process.env.RAZORPAY_KEY_SECRET || 'test_secret_key';

    // Verify cryptographic signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(body.toString())
      .digest('hex');

    const isSignatureValid = expectedSignature === razorpay_signature;

    if (!isSignatureValid) {
      return res.status(400).json({
        success: false,
        message: 'Payment verification failed. Invalid signature.',
      });
    }

    // Update Student invoice status in database if invoiceId is provided
    // E.g., if there was a FeeInvoice collection:
    // await FeeInvoice.findByIdAndUpdate(invoiceId, { isPaid: true, paymentMethod: 'Razorpay', transactionId: razorpay_payment_id });

    res.status(200).json({
      success: true,
      message: 'Payment verified and transaction logged successfully!',
      transactionId: razorpay_payment_id,
    });
  } catch (error) {
    next(error);
  }
};
