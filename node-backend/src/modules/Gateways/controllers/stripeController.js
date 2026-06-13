const Stripe = require('stripe');
const Gateway = require('../models/Gateway');

/**
 * Stripe Payment Integration Controller
 */

// @desc    Create Stripe Payment Intent
// @route   POST /api/gateways/stripe/create-intent
// @access  Private
exports.createPaymentIntent = async (req, res, next) => {
  try {
    const { amount, currency } = req.body;

    if (!amount) {
      return res.status(400).json({ success: false, message: 'Please provide payment amount' });
    }

    // Retrieve active Stripe credentials from dynamic settings
    const gateway = await Gateway.findOne({ name: 'Stripe', isActive: true });
    
    // Fallback developer credentials
    const secretKey = gateway ? gateway.apiSecret : process.env.STRIPE_SECRET_KEY || 'sk_test_developer_key';
    
    const stripe = new Stripe(secretKey);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // convert to cents (Stripe accepts subunit)
      currency: currency || 'usd',
      metadata: { integration_check: 'accept_a_payment' },
    });

    res.status(201).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      publishableKey: gateway ? gateway.apiKey : process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_developer_key',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Secure Stripe Server Webhook processing
// @route   POST /api/gateways/stripe/webhook
// @access  Public
exports.stripeWebhook = async (req, res, next) => {
  try {
    // Retrieve webhook endpoint secret
    const gateway = await Gateway.findOne({ name: 'Stripe', isActive: true });
    const webhookSecret = gateway ? gateway.webhookSecret : process.env.STRIPE_WEBHOOK_SECRET;

    const secretKey = gateway ? gateway.apiSecret : process.env.STRIPE_SECRET_KEY || 'sk_test_developer_key';
    const stripe = new Stripe(secretKey);

    let event = req.body;

    // Verify webhook signature authenticity if secret is defined
    if (webhookSecret) {
      const sig = req.headers['stripe-signature'];
      try {
        event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
      } catch (err) {
        return res.status(400).send(`Webhook Signature Error: ${err.message}`);
      }
    }

    // Process different event statuses
    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        console.log(`[Stripe Webhook] PaymentIntent for ${paymentIntent.amount} was successful!`);
        // Handle invoice provisioning / database updates here
        break;
      case 'payment_intent.payment_failed':
        const intentFailed = event.data.object;
        console.log(`[Stripe Webhook] Payment failed for: ${intentFailed.last_payment_error?.message}`);
        break;
      default:
        console.log(`[Stripe Webhook] Unhandled event type ${event.type}`);
    }

    res.status(200).json({ received: true });
  } catch (error) {
    next(error);
  }
};
