const Cart = require('../models/cartModel');
const Product = require('../models/productModel');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    if (cart) {
      res.json(cart);
    } else {
      res.status(404).json({ message: 'Cart not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Add to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let cart = await Cart.findOne({ userId: req.user.id });

    if (cart) {
      // Cart exists, update it
      const itemIndex = cart.items.findIndex((p) => p.productId == productId);

      if (itemIndex > -1) {
        // Product exists in the cart, update the quantity
        let productItem = cart.items[itemIndex];
        productItem.quantity += quantity;
        cart.items[itemIndex] = productItem;
      } else {
        // Product does not exist in cart, add new item
        cart.items.push({ productId, quantity, price: product.price });
      }
      cart.total = cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
      cart = await cart.save();
      return res.status(201).json(cart);
    } else {
      // No cart for user, create new cart
      const newCart = await Cart.create({
        userId: req.user.id,
        items: [{ productId, quantity, price: product.price }],
        total: quantity * product.price,
      });
      return res.status(201).json(newCart);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update cart
// @route   PUT /api/cart
// @access  Private
const updateCart = async (req, res) => {
  const { productId, quantity } = req.body;

  try {
    let cart = await Cart.findOne({ userId: req.user.id });

    if (cart) {
      const itemIndex = cart.items.findIndex((p) => p.productId == productId);

      if (itemIndex > -1) {
        let productItem = cart.items[itemIndex];
        productItem.quantity = quantity;
        cart.items[itemIndex] = productItem;
        cart.total = cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
        cart = await cart.save();
        return res.status(200).json(cart);
      } else {
        return res.status(404).json({ message: 'Item not in cart' });
      }
    } else {
      return res.status(404).json({ message: 'Cart not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Remove from cart
// @route   DELETE /api/cart/items/:productId
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id });

    if (cart) {
      cart.items = cart.items.filter(
        (item) => item.productId != req.params.productId
      );
      cart.total = cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
      cart = await cart.save();
      return res.status(200).json(cart);
    } else {
      return res.status(404).json({ message: 'Cart not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
};
