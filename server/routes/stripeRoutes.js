// popmarket/server/routes/stripeRoutes.js

const express = require('express');
const {
  getStripeConfig,
  createPaymentIntent,
} = require('../controllers/stripeController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

// public
router.get('/config', getStripeConfig);

// protected
router.post(
  '/create-payment-intent',
  protect,
  createPaymentIntent
);

module.exports = router;
