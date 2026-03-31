const User = require('../models/User');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }
    user = new User({ name, email, password });
    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.status(201).json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const AdminLogin = async (req, res) => {

  const { email, password } = req.body;

  try {

    // Find user
    const user = await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        message: 'Invalid email or password'
      });

    }

    // Check password
    const isMatch =
      await user.matchPassword(password);

    if (!isMatch) {

      return res.status(400).json({
        message: 'Invalid email or password'
      });

    }

    // ✅ Check role (important)
    if (user.role !== "admin") {

      return res.status(403).json({
        message: "Access denied. Not an admin."
      });

    }

    // Create token
    const token = jwt.sign(

      {
        id: user._id,
        role: user.role   // include role
      },

      process.env.JWT_SECRET,

      {
        expiresIn: '1d'
      }

    );

    // ✅ Send role to frontend
    res.json({

      token,
      role: user.role

    });

  }

  catch (err) {

    console.error(err);

    res.status(500).json({
      message: 'Server error'
    });

  }

};

module.exports = { signup, login, AdminLogin };