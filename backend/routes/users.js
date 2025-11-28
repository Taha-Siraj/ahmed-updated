const express = require('express');
const router = express.Router();
const {
  getMe,
  getUser,
  updateBalance
} = require('../controllers/userController');
const {
  validateUpdateBalance
} = require('../middleware/validation');
const {
  protect,
  admin
} = require('../middleware/auth');

// Protected routes
router.get('/me', protect, getMe);
router.get('/:id', protect, getUser);
router.patch('/update-balance', protect, admin, validateUpdateBalance, updateBalance);

module.exports = router;
