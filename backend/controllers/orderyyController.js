const Order = require('../models/Order');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const mongoose = require('mongoose');
const logger = require('../utils/logger');
const { processUpload } = require('../middleware/upload');

/**
 * Create order (Orderyy)
 */
const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productLink, description, quantity, requestedPrice } = req.body;

    // Process uploaded images
    const images = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploadResult = await processUpload(req, file, userId);
        images.push(uploadResult.url);
      }
    }

    if (images.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one image is required',
      });
    }

    const order = await Order.create({
      userId,
      images,
      productLink,
      description: description || '',
      quantity,
      requestedPrice: requestedPrice || null,
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: { orderId: order._id, order },
    });
  } catch (error) {
    logger.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
    });
  }
};

/**
 * Get orders
 */
const getOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const role = req.user.role;
    const { page = 1, limit = 10, status } = req.query;
    const skip = (page - 1) * limit;

    // Admin can see all orders, customers see only their own
    const query = role === 'admin' ? {} : { userId };
    if (status) query.status = status;

    const [orders, total] = await Promise.all([
      Order.find(query)
        .populate('userId', 'firstName lastName phone accountNumber')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Order.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    logger.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
    });
  }
};

/**
 * Quote order (admin only)
 */
const quoteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { quotedPrice } = req.body;

    const order = await Order.findById(id).populate('userId');
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (order.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Order is already ${order.status}`,
      });
    }

    order.quotedPrice = quotedPrice;
    order.status = 'quoted';
    await order.save();

    // Create notification
    const { createNotification } = require('../utils/notifications');
    await createNotification(
      order.userId._id,
      'order_quoted',
      'Order Quoted',
      `Your order has been quoted at $${quotedPrice}`,
      { orderId: order._id, quotedPrice }
    );

    res.json({
      success: true,
      message: 'Order quoted successfully',
      data: { order },
    });
  } catch (error) {
    logger.error('Quote order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to quote order',
    });
  }
};

/**
 * Confirm order (customer)
 */
const confirmOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id } = req.params;
    const userId = req.user._id;

    const order = await Order.findOne({ _id: id, userId }).session(session);
    if (!order) {
      await session.abortTransaction();
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (order.status !== 'quoted') {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: `Order must be quoted before confirmation. Current status: ${order.status}`,
      });
    }

    if (!order.quotedPrice) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: 'Order has no quoted price',
      });
    }

    // Check wallet balance
    const user = await User.findById(userId).session(session);
    if (user.walletBalance < order.quotedPrice) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: `Insufficient balance. Required: $${order.quotedPrice}, Available: $${user.walletBalance}`,
      });
    }

    // Deduct from wallet
    user.walletBalance -= order.quotedPrice;
    await user.save({ session });

    // Create transaction
    await Transaction.create([{
      userId,
      type: 'debit',
      amount: order.quotedPrice,
      reference: `ORDER_${id}`,
      meta: {
        orderId: id,
      },
    }], { session });

    // Update order
    order.status = 'placed';
    await order.save({ session });

    await session.commitTransaction();

    // Create notification
    const { createNotification } = require('../utils/notifications');
    await createNotification(
      userId,
      'order_placed',
      'Order Placed',
      `Your order has been placed successfully. Amount: $${order.quotedPrice}`,
      { orderId: order._id, amount: order.quotedPrice }
    );

    res.json({
      success: true,
      message: 'Order confirmed successfully',
      data: {
        order,
        remainingBalance: user.walletBalance,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    logger.error('Confirm order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to confirm order',
    });
  } finally {
    session.endSession();
  }
};

module.exports = {
  createOrder,
  getOrders,
  quoteOrder,
  confirmOrder,
};
