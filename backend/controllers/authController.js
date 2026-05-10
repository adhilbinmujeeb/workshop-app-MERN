const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const { users } = require('../data/fallbackStore');
const { JWT_SECRET } = require('../config/auth');

const isDbConnected = () => mongoose.connection.readyState === 1;

const signToken = (user) => jwt.sign(
  { id: user._id || user.id, isAdmin: user.isAdmin },
  JWT_SECRET,
  { expiresIn: '7d' }
);

const serializeUser = (user) => ({
  id: user._id || user.id,
  name: user.name,
  email: user.email,
  isAdmin: user.isAdmin
});

const demoAdmin = {
  id: 'admin',
  name: 'Admin',
  email: 'admin',
  isAdmin: true
};

// REGISTER
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = isDbConnected()
      ? await User.findOne({ email })
      : users.find((user) => user.email === email);

    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const user = isDbConnected()
      ? await User.create({
          name,
          email,
          password: hashedPassword
        })
      : {
          id: `user-${Date.now()}`,
          name,
          email,
          password: hashedPassword,
          isAdmin: false
        };

    if (!isDbConnected()) {
      users.push(user);
    }

    // Create token
    const token = signToken(user);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: serializeUser(user)
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// LOGIN
const loginUser = async (req, res) => {
  try {
    const email = req.body.email?.trim();
    const { password } = req.body;

    if (email === 'admin' && password === 'admin') {
      const token = signToken(demoAdmin);
      return res.status(200).json({
        message: 'Login successful',
        token,
        user: serializeUser(demoAdmin)
      });
    }

    // Check if user exists
    const user = isDbConnected()
      ? await User.findOne({ email })
      : users.find((existingUser) => existingUser.email === email);

    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Create token
    const token = signToken(user);

    res.status(200).json({
      message: 'Login successful',
      token,
      user: serializeUser(user)
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { registerUser, loginUser };
