// popmarket/server/controllers/orderController.js

const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Create new order and decrement stock
// @route   POST /api/orders
// @access  Private
const addOrder = async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    paymentResult = {},
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  // Build order object
  const orderData = {
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    paymentResult,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    isPaid: paymentMethod === 'Stripe' && paymentResult.status === 'succeeded',
    paidAt: paymentMethod === 'Stripe' && paymentResult.status === 'succeeded' ? Date.now() : undefined,
  };

  // Create the order
  const order = await Order.create(orderData);

  // Decrement stock for each ordered product
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    if (product) {
      product.countInStock = Math.max(product.countInStock - item.qty, 0);
      await product.save();
    }
  }

  res.status(201).json(order);
};

// @desc    Get logged-in user's orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
};

// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (order) {
    return res.json(order);
  }
  return res.status(404).json({ message: 'Order not found' });
};

// @desc    Get all orders (admin)
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name email');
  res.json(orders);
};

// @desc    Mark order as delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const deliverOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  order.isDelivered = true;
  order.deliveredAt = Date.now();
  const updated = await order.save();
  res.json(updated);
};

module.exports = {
  addOrder,
  getMyOrders,
  getOrderById,
  getOrders,
  deliverOrder,
};
