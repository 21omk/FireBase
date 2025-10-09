const express = require('express');
const router = express.Router();
const {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
} = require('../controllers/cartController');

const { protect } = require('../../middleware/authMiddleware');

router.route('/').get(protect, getCart).post(protect, addToCart).put(protect, updateCart);
router.route('/items/:productId').delete(protect, removeFromCart);

module.exports = router;
