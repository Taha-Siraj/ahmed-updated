const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { auth } = require('../middleware/auth');
const { adminAuth } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');

router.post(
  '/',
  auth,
  orderController.uploadMiddleware,
  validate(schemas.createOrder),
  orderController.createOrder
);
router.get('/', auth, orderController.getOrders);
router.get('/:id', auth, orderController.getOrder);
router.post('/:id/quote', adminAuth, validate(schemas.quoteOrder), orderController.quoteOrder);
router.post('/:id/confirm', auth, orderController.confirmOrder);
router.post('/:id/reject', auth, orderController.rejectOrder);

module.exports = router;
