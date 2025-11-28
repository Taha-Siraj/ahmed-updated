const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { adminAuth } = require('../middleware/auth');
const { validateParams, validateQuery, validate, schemas } = require('../middleware/validation');

// Get all users
router.get(
  '/users',
  adminAuth,
  validateQuery(schemas.pagination),
  adminController.getUsers
);

// Get all boxes
router.get(
  '/boxes',
  adminAuth,
  validateQuery(schemas.pagination),
  adminController.getBoxes
);

// Get all orders
router.get(
  '/orders',
  adminAuth,
  validateQuery(schemas.pagination),
  adminController.getOrders
);

// Set user balance
router.put(
  '/user/:id/balance',
  adminAuth,
  validateParams(schemas.objectId),
  validate(schemas.setBalance),
  adminController.setBalance
);

module.exports = router;
