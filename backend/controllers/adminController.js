const User = require('../models/User');
const Package = require('../models/Package');
const Order = require('../models/Order');
const Transaction = require('../models/Transaction');
const mongoose = require('mongoose');
const logger = require('../utils/logger');

/**
 * Get all users (admin)
 */
const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, role, search } = req.query;
    const skip = (page - 1) * limit;

    const query = {};
    if (role) query.role = role;
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { accountNumber: { $regex: search, $options: 'i' } },
      ];
    }

    const [users, total] = await Promise.all([
      User.find(query)
        .select('-otp -refreshTokens')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      User.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    logger.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users',
    });
  }
};

/**
 * Get all packages (admin)
 */
const getBoxes = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, userId } = req.query;
    const skip = (page - 1) * limit;

    const query = {};
    if (status) query.status = status;
    if (userId) query.userId = userId;

    const [packages, total] = await Promise.all([
      Package.find(query)
        .populate('userId', 'firstName lastName phone accountNumber')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Package.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        packages,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    logger.error('Get boxes error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch packages',
    });
  }
};

/**
 * Get all orders (admin)
 */
const getOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const skip = (page - 1) * limit;

    const query = {};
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
 * Set user balance (admin)
 */
const setBalance = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id } = req.params;
    const { amount } = req.body;

    const user = await User.findById(id).session(session);
    if (!user) {
      await session.abortTransaction();
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const oldBalance = user.walletBalance;
    user.walletBalance = amount;
    await user.save({ session });

    // Create transaction record
    const difference = amount - oldBalance;
    if (difference !== 0) {
      await Transaction.create([{
        userId: id,
        type: difference > 0 ? 'credit' : 'debit',
        amount: Math.abs(difference),
        reference: `ADMIN_ADJUSTMENT_${Date.now()}`,
        meta: {
          adminId: req.user._id,
          oldBalance,
          newBalance: amount,
          adjustment: true,
        },
      }], { session });
    }

    await session.commitTransaction();

    res.json({
      success: true,
      message: 'Balance updated successfully',
      data: {
        userId: id,
        oldBalance,
        newBalance: amount,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    logger.error('Set balance error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update balance',
    });
  } finally {
    session.endSession();
  }
};

module.exports = {
  getUsers,
  getBoxes,
  getOrders,
  setBalance,
};
