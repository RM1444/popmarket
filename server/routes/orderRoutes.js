// popmarket/server/routes/orderRoutes.js

const express = require('express');
const {
  addOrder,
  getMyOrders,
  getOrderById,
  getOrders,
  deliverOrder,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

// Create order & list all orders (admin)
router
  .route('/')
  .post(protect, addOrder)
  .get(protect, admin, getOrders);

// Logged-in user's orders
router.route('/myorders').get(protect, getMyOrders);

// Mark as delivered
router.route('/:id/deliver').put(protect, admin, deliverOrder);

// Single order by ID
router.route('/:id').get(protect, getOrderById);

module.exports = router;
