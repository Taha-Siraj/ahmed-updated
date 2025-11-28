const Joi = require('joi');

const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message),
      });
    }

    req.body = value;
    next();
  };
};

const validateParams = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.params, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message),
      });
    }

    req.params = value;
    next();
  };
};

const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message),
      });
    }

    req.query = value;
    next();
  };
};

// Validation schemas
const schemas = {
  sendOTP: Joi.object({
    phone: Joi.string().required().pattern(/^\+[1-9]\d{1,14}$/).message('Phone must be in E.164 format (e.g., +1234567890)'),
  }),

  verifyOTP: Joi.object({
    phone: Joi.string().required().pattern(/^\+[1-9]\d{1,14}$/),
    otp: Joi.string().required().length(6).pattern(/^\d+$/),
  }),

  refreshToken: Joi.object({
    refreshToken: Joi.string().required(),
  }),

  register: Joi.object({
    phone: Joi.string().required().pattern(/^\+[1-9]\d{1,14}$/),
    firstName: Joi.string().required().min(1).max(50),
    lastName: Joi.string().required().min(1).max(50),
  }),

  requestPicture: Joi.object({}),

  requestCount: Joi.object({}),

  updatePackage: Joi.object({
    dimensions: Joi.object({
      length: Joi.number().min(0).optional(),
      width: Joi.number().min(0).optional(),
      height: Joi.number().min(0).optional(),
    }).optional(),
    weight: Joi.number().min(0).optional(),
    insideImageUrl: Joi.string().uri().optional(),
    totalItemsCount: Joi.number().integer().min(0).optional(),
  }),

  completePackageRequest: Joi.object({
    imageUrl: Joi.string().uri().optional(),
    count: Joi.number().integer().min(0).optional(),
    notes: Joi.string().max(500).optional(),
  }),

  createOrder: Joi.object({
    productLink: Joi.string().uri().required(),
    description: Joi.string().max(1000).optional().allow(''),
    quantity: Joi.number().integer().min(1).required(),
    requestedPrice: Joi.number().min(0).optional(),
  }),

  quoteOrder: Joi.object({
    quotedPrice: Joi.number().min(0).required(),
  }),

  topupWallet: Joi.object({
    amount: Joi.number().min(0.01).required(),
    paymentMethod: Joi.string().optional(),
  }),

  setBalance: Joi.object({
    amount: Joi.number().required(),
  }),

  objectId: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),

  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
  }),
};

module.exports = { validate, validateParams, validateQuery, schemas };
