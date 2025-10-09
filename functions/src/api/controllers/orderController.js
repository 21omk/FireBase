const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const order = await Order.create({
      userId: req.user.id,
      items: cart.items,
      total: cart.total,
      shippingAddress: req.body.shippingAddress,
    });

    // Clear the cart after creating the order
    await Cart.deleteOne({ _id: cart._id });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get user orders
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createOrder,
  getOrders,
};
