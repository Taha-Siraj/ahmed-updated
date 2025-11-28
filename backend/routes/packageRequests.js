const express = require('express');
const router = express.Router();
const packageRequestController = require('../controllers/packageRequestController');
const { warehouseAuth } = require('../middleware/auth');
const { validateParams, validateQuery, validate, schemas } = require('../middleware/validation');

// Get package requests
router.get(
  '/',
  warehouseAuth,
  validateQuery(schemas.pagination),
  packageRequestController.getPackageRequests
);

// Complete package request
router.put(
  '/:id/complete',
  warehouseAuth,
  validateParams(schemas.objectId),
  validate(schemas.completePackageRequest),
  packageRequestController.completePackageRequest
);

module.exports = router;

