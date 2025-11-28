const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { auth } = require('../middleware/auth');
const { validate, validateQuery, schemas } = require('../middleware/validation');

// Get wallet balance
router.get(
  '/',
  auth,
  walletController.getWallet
);

// Get transactions
router.get(
  '/transactions',
  auth,
  validateQuery(schemas.pagination),
  walletController.getTransactions
);

// Top up wallet
router.post(
  '/topup',
  auth,
  validate(schemas.topupWallet),
  walletController.topupWallet
);

module.exports = router;
