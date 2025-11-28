const multer = require('multer');
const path = require('path');
const fs = require('fs');
const AWS = require('aws-sdk');
const logger = require('../utils/logger');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure S3 if enabled
let s3 = null;
if (process.env.S3_ENABLED === 'true') {
  s3 = new AWS.S3({
    accessKeyId: process.env.S3_ACCESS_KEY,
    secretAccessKey: process.env.S3_SECRET_KEY,
    region: process.env.S3_REGION,
  });
}

// Local storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    // Sanitize filename
    const sanitized = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + sanitized);
  }
});

// Memory storage for S3 uploads
const memoryStorage = multer.memoryStorage();

// File filter
const fileFilter = (req, file, cb) => {
  // Accept images only
  const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed (JPEG, PNG, GIF, WebP)'), false);
  }
};

// Choose storage based on S3_ENABLED
const selectedStorage = process.env.S3_ENABLED === 'true' ? memoryStorage : storage;

const upload = multer({
  storage: selectedStorage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: fileFilter
});

// Upload to S3
const uploadToS3 = async (file, userId) => {
  if (!s3) {
    throw new Error('S3 is not configured');
  }

  const sanitized = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
  const key = `uploads/${userId}/${Date.now()}-${sanitized}`;

  const params = {
    Bucket: process.env.S3_BUCKET,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype,
    ACL: 'public-read', // Make files publicly accessible
  };

  const result = await s3.upload(params).promise();
  return result.Location;
};

// Helper to get file URL
const getFileURL = (req, filename) => {
  if (!filename) return null;
  
  if (process.env.S3_ENABLED === 'true') {
    // If filename is already a full URL (from S3), return it
    if (filename.startsWith('http://') || filename.startsWith('https://')) {
      return filename;
    }
  }
  
  const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
  return `${baseUrl}/uploads/${filename}`;
};

// Middleware for single image upload
const uploadSingle = (fieldName = 'image') => {
  return upload.single(fieldName);
};

// Middleware for multiple image upload
const uploadMultiple = (fieldName = 'images', maxCount = 5) => {
  return upload.array(fieldName, maxCount);
};

// Process uploaded file (local or S3)
const processUpload = async (req, file, userId) => {
  if (process.env.S3_ENABLED === 'true') {
    const url = await uploadToS3(file, userId);
    return {
      filename: path.basename(url),
      url: url,
      mimeType: file.mimetype,
      size: file.size,
    };
  } else {
    const url = getFileURL(req, file.filename);
    return {
      filename: file.filename,
      url: url,
      mimeType: file.mimetype,
      size: file.size,
    };
  }
};

module.exports = {
  uploadSingle,
  uploadMultiple,
  getFileURL,
  processUpload,
};
