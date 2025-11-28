const Upload = require('../models/Upload');
const { processUpload } = require('../middleware/upload');
const logger = require('../utils/logger');

/**
 * Upload image
 */
const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
      });
    }

    const userId = req.user._id;
    const uploadResult = await processUpload(req, req.file, userId);

    // Save upload record
    const upload = await Upload.create({
      userId,
      filename: uploadResult.filename,
      url: uploadResult.url,
      mimeType: uploadResult.mimeType,
      size: uploadResult.size,
    });

    res.json({
      success: true,
      message: 'Image uploaded successfully',
      data: {
        url: uploadResult.url,
        uploadId: upload._id,
      },
    });
  } catch (error) {
    logger.error('Upload image error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload image',
    });
  }
};

module.exports = {
  uploadImage,
};

