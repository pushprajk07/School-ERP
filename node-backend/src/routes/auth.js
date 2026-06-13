const express = require('express');
const router = express.Router();
const {
  signup,
  login,
  getMe,
  logout,
  changePassword,
  profileUpdate,
  register,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/signup', signup);
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/me', protect, getMe);
router.get('/profile', protect, getMe);
router.get('/user', protect, getMe);
router.post('/logout', protect, logout);
router.post('/change-password', protect, changePassword);
router.post('/profile-update', protect, profileUpdate);

module.exports = router;
