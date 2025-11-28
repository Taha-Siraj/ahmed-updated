const express = require('express');
const router = express.Router();
const { getBalance, addBalance, deductBalance } = require('../controllers/balanceController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getBalance);
router.put('/add', protect, addBalance);
router.put('/deduct', protect, deductBalance);

module.exports = router;

