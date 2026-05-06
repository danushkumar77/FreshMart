const User = require('../models/User');
const Product = require('../models/Product');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (user) {
      // Manually populate cart products
      let populatedCart = [];
      if (user.cart && user.cart.length > 0) {
        populatedCart = await Promise.all(user.cart.map(async item => {
          const product = await Product.findByPk(item.product);
          return { product, quantity: item.quantity };
        }));
      }

      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        cart: populatedCart
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile (or cart)
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      if (req.body.password) {
        user.password = req.body.password;
      }
      if (req.body.cart) {
        // When cart changes, we update the JSONB column
        // Make sure it doesn't try to store populated objects if the frontend sends them back
        user.cart = req.body.cart.map(item => ({
          product: item.product.id || item.product._id || item.product,
          quantity: item.quantity
        }));
      }

      const updatedUser = await user.save();
      
      let populatedCart = [];
      if (updatedUser.cart && updatedUser.cart.length > 0) {
        populatedCart = await Promise.all(updatedUser.cart.map(async item => {
          const product = await Product.findByPk(item.product);
          return { product, quantity: item.quantity };
        }));
      }

      res.json({
        _id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        cart: populatedCart
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUserProfile, updateUserProfile, getUsers };
