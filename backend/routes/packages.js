const express = require('express');
const router = express.Router();
const packageController = require('../controllers/packageController');
const { auth } = require('../middleware/auth');

router.get('/', auth, packageController.getPackages);
router.get('/:id', auth, packageController.getPackage);
router.post('/:id/request', auth, packageController.createPackageRequest);

module.exports = router;
