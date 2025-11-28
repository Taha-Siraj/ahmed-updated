const express = require('express');
const router = express.Router();
const orderyyController = require('../controllers/orderyyController');
const { auth, adminAuth } = require('../middleware/auth');
const { uploadMultiple } = require('../middleware/upload');
const { validate, validateParams, validateQuery, schemas } = require('../middleware/validation');

// Create order
router.post(
  '/',
  auth,
  uploadMultiple('images', 5),
  validate(schemas.createOrder),
  orderyyController.createOrder
);

// Get orders
router.get(
  '/',
  auth,
  validateQuery(schemas.pagination),
  orderyyController.getOrders
);

// Quote order (admin)
router.post(
  '/:id/quote',
  adminAuth,
  validateParams(schemas.objectId),
  validate(schemas.quoteOrder),
  orderyyController.quoteOrder
);

// Confirm order (customer)
router.post(
  '/:id/confirm',
  auth,
  validateParams(schemas.objectId),
  orderyyController.confirmOrder
);

module.exports = router;
