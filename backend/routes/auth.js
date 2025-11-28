const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validate, schemas } = require('../middleware/validation');
const { auth } = require('../middleware/auth');
const { otpLimiter, authLimiter } = require('../middleware/rateLimiter');

// Send OTP
router.post(
  '/send-otp',
  otpLimiter,
  validate(schemas.sendOTP),
  authController.sendOTP
);

// Verify OTP
router.post(
  '/verify-otp',
  authLimiter,
  validate(schemas.verifyOTP),
  authController.verifyOTP
);

// Refresh token
router.post(
  '/refresh',
  authLimiter,
  validate(schemas.refreshToken),
  authController.refreshToken
);

// Register
router.post(
  '/register',
  authLimiter,
  validate(schemas.register),
  authController.register
);

// Get current user
router.get(
  '/me',
  auth,
  authController.getMe
);

module.exports = router;
