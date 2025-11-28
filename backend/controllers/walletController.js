const User = require('../models/User');
const Transaction = require('../models/Transaction');
const mongoose = require('mongoose');
const logger = require('../utils/logger');

/**
 * Get wallet balance
 */
const getWallet = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('walletBalance');
    
    res.json({
      success: true,
      data: {
        balance: user.walletBalance,
        currency: 'USD',
      },
    });
  } catch (error) {
    logger.error('Get wallet error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch wallet balance',
    });
  }
};

/**
 * Get wallet transactions
 */
const getTransactions = async (req, res) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 20, type } = req.query;
    const skip = (page - 1) * limit;

    const query = { userId };
    if (type) query.type = type;

    const [transactions, total] = await Promise.all([
      Transaction.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Transaction.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        transactions,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    logger.error('Get transactions error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch transactions',
    });
  }
};

/**
 * Top up wallet
 */
const topupWallet = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.user._id;
    const { amount, paymentMethod } = req.body;

    // Check idempotency key to prevent double charging
    const idempotencyKey = req.headers['idempotency-key'];
    if (idempotencyKey) {
      const existingTransaction = await Transaction.findOne({
        reference: `TOPUP_${idempotencyKey}`,
      }).session(session);
      
      if (existingTransaction) {
        await session.abortTransaction();
        return res.json({
          success: true,
          message: 'Top-up already processed',
          data: {
            transactionId: existingTransaction._id,
            amount: existingTransaction.amount,
          },
        });
      }
    }

    // For now, implement mock top-up
    // In production, integrate with payment gateway (Stripe, PayPal, etc.)
    // and only credit on confirmed webhook
    
    const user = await User.findById(userId).session(session);
    
    // Credit wallet
    user.walletBalance += amount;
    await user.save({ session });

    // Create transaction
    const transaction = await Transaction.create([{
      userId,
      type: 'credit',
      amount,
      reference: idempotencyKey ? `TOPUP_${idempotencyKey}` : `TOPUP_${Date.now()}`,
      meta: {
        paymentMethod: paymentMethod || 'mock',
        topup: true,
      },
    }], { session });

    await session.commitTransaction();

    // Create notification
    const { createNotification } = require('../utils/notifications');
    await createNotification(
      userId,
      'wallet_topup',
      'Wallet Top-up',
      `Your wallet has been credited with $${amount}`,
      { amount, transactionId: transaction[0]._id }
    );

    res.json({
      success: true,
      message: 'Wallet topped up successfully',
      data: {
        transactionId: transaction[0]._id,
        amount,
        newBalance: user.walletBalance,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    logger.error('Top up wallet error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to top up wallet',
    });
  } finally {
    session.endSession();
  }
};

module.exports = {
  getWallet,
  getTransactions,
  topupWallet,
};
