const User = require('../models/User');

const addToCart = async (req, res) => {
  const { productId } = req.body;
  try {
    const user = await User.findById(req.user);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    user.cart.push({ product: productId });
    await user.save();
    res.json({ message: 'Added to cart' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user).populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const removeFromCart = async (req, res) => {
  const { productId } = req.params;
  try {
    const user = await User.findById(req.user);
    user.cart = user.cart.filter(item => item.product.toString() !== productId);
    await user.save();
    res.json({ message: 'Removed from cart' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { addToCart, getCart, removeFromCart };