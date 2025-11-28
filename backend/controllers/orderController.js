const Order = require('../models/Order');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const { sequelize } = require('../config/database');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/orders';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

exports.uploadMiddleware = upload.array('images', 10);

// Create order
exports.createOrder = async (req, res, next) => {
  try {
    const { productName, productLink, quantity, requestedPrice } = req.body;
    const images = req.files
      ? req.files.map((file) => `/uploads/orders/${file.filename}`)
      : [];

    const order = await Order.create({
      userId: req.user.id,
      productName,
      productLink,
      quantity: parseInt(quantity),
      images,
      requestedPrice: requestedPrice ? parseFloat(requestedPrice) : null,
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// Get orders
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

// Get single order
exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Quote order
exports.quoteOrder = async (req, res, next) => {
  try {
    const { adminPrice } = req.body;
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    order.adminPrice = parseFloat(adminPrice);
    order.status = 'quoted';
    await order.save();

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// Accept order and deduct wallet
exports.confirmOrder = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const order = await Order.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
        status: 'quoted',
      },
      transaction: t,
    });

    if (!order) {
      await t.rollback();
      return res.status(404).json({
        success: false,
        message: 'Order not found or not quoted',
      });
    }

    if (!order.adminPrice) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: 'Order not quoted yet',
      });
    }

    // Check wallet balance
    const user = await User.findByPk(req.user.id, { transaction: t });
    if (parseFloat(user.walletBalance) < parseFloat(order.adminPrice)) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: 'Insufficient wallet balance',
      });
    }

    // Deduct from wallet
    user.walletBalance = parseFloat(user.walletBalance) - parseFloat(order.adminPrice);
    await user.save({ transaction: t });

    // Create transaction
    await Transaction.create(
      {
        userId: req.user.id,
        type: 'debit',
        amount: parseFloat(order.adminPrice),
        reference: `Order payment: ${order.productName}`,
        meta: { orderId: order.id },
      },
      { transaction: t }
    );

    // Update order status
    order.status = 'accepted';
    await order.save({ transaction: t });

    await t.commit();

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

// Reject order
exports.rejectOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    order.status = 'cancelled';
    await order.save();

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

};
