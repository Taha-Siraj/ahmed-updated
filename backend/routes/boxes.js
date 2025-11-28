const express = require('express');
const router = express.Router();
const boxController = require('../controllers/boxController');
const { auth, warehouseAuth } = require('../middleware/auth');
const { validateParams, validateQuery, schemas } = require('../middleware/validation');

// Get my boxes
router.get(
  '/my-boxes',
  auth,
  validateQuery(schemas.pagination),
  boxController.getMyBoxes
);

// Get box by ID
router.get(
  '/:id',
  auth,
  validateParams(schemas.objectId),
  boxController.getBox
);

// Request picture
router.post(
  '/:id/request-picture',
  auth,
  validateParams(schemas.objectId),
  validate(schemas.requestPicture),
  boxController.requestPicture
);

// Request count
router.post(
  '/:id/request-count',
  auth,
  validateParams(schemas.objectId),
  validate(schemas.requestCount),
  boxController.requestCount
);

// Update package (warehouse/admin)
router.put(
  '/:id',
  warehouseAuth,
  validateParams(schemas.objectId),
  validate(schemas.updatePackage),
  boxController.updatePackage
);

module.exports = router;
