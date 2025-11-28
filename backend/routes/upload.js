const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const { auth } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');

// Upload image
router.post(
  '/image',
  auth,
  uploadSingle('file'),
  uploadController.uploadImage
);

module.exports = router;
