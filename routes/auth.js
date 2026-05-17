const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Show signup page
router.get('/signup', (req, res) => {
  res.render('signup', { error: null });
});

// Handle signup
router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.render('signup', { error: 'Email already registered!' });
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed });
  res.redirect('/login');
});

// Show login page
router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// Handle login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.render('login', { error: 'User not found!' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.render('login', { error: 'Wrong password!' });
  const token = jwt.sign({ id: user._id, role: user.role }, 'secret123', { expiresIn: '1d' });
  res.cookie('token', token, { httpOnly: true });
  res.redirect('/');
});

// Logout
router.get('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
});

module.exports = router;