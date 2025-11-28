const Package = require('../models/Package');
const PackageRequest = require('../models/PackageRequest');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const mongoose = require('mongoose');
const logger = require('../utils/logger');

const SERVICE_COST = parseFloat(process.env.SERVICE_COST || '1.00');

/**
 * Get user's packages (My Boxes)
 */
const getMyBoxes = async (req, res) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const [packages, total] = await Promise.all([
      Package.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Package.countDocuments({ userId }),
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
    logger.error('Get my boxes error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch packages',
    });
  }
};

/**
 * Get package by ID
 */
const getBox = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const package = await Package.findOne({ _id: id, userId })
      .populate('pictureRequest.requestId', 'status result')
      .populate('countRequest.requestId', 'status result');

    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    res.json({
      success: true,
      data: { package },
    });
  } catch (error) {
    logger.error('Get box error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid package ID',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Failed to fetch package',
    });
  }
};

/**
 * Request picture for package
 */
const requestPicture = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id } = req.params;
    const userId = req.user._id;

    // Check package ownership
    const package = await Package.findOne({ _id: id, userId }).session(session);
    if (!package) {
      await session.abortTransaction();
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    // Check if already requested
    if (package.pictureRequest.requested) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: 'Picture request already exists',
      });
    }

    // Check wallet balance
    const user = await User.findById(userId).session(session);
    if (user.walletBalance < SERVICE_COST) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: `Insufficient balance. Required: $${SERVICE_COST}, Available: $${user.walletBalance}`,
      });
    }

    // Deduct from wallet
    user.walletBalance -= SERVICE_COST;
    await user.save({ session });

    // Create transaction
    const transaction = await Transaction.create([{
      userId,
      type: 'debit',
      amount: SERVICE_COST,
      reference: `PICTURE_REQUEST_${id}`,
      meta: {
        packageId: id,
        requestType: 'picture',
      },
    }], { session });

    // Create package request
    const packageRequest = await PackageRequest.create([{
      packageId: id,
      customerId: userId,
      requestType: 'picture',
      cost: SERVICE_COST,
      status: 'requested',
    }], { session });

    // Update package
    package.pictureRequest = {
      requested: true,
      paid: true,
      requestId: packageRequest[0]._id,
    };
    await package.save({ session });

    await session.commitTransaction();

    res.json({
      success: true,
      message: 'Picture request created successfully',
      data: {
        requestId: packageRequest[0]._id,
        transactionId: transaction[0]._id,
        remainingBalance: user.walletBalance,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    logger.error('Request picture error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create picture request',
    });
  } finally {
    session.endSession();
  }
};

/**
 * Request count for package
 */
const requestCount = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id } = req.params;
    const userId = req.user._id;

    // Check package ownership
    const package = await Package.findOne({ _id: id, userId }).session(session);
    if (!package) {
      await session.abortTransaction();
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    // Check if already requested
    if (package.countRequest.requested) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: 'Count request already exists',
      });
    }

    // Check wallet balance
    const user = await User.findById(userId).session(session);
    if (user.walletBalance < SERVICE_COST) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: `Insufficient balance. Required: $${SERVICE_COST}, Available: $${user.walletBalance}`,
      });
    }

    // Deduct from wallet
    user.walletBalance -= SERVICE_COST;
    await user.save({ session });

    // Create transaction
    const transaction = await Transaction.create([{
      userId,
      type: 'debit',
      amount: SERVICE_COST,
      reference: `COUNT_REQUEST_${id}`,
      meta: {
        packageId: id,
        requestType: 'count',
      },
    }], { session });

    // Create package request
    const packageRequest = await PackageRequest.create([{
      packageId: id,
      customerId: userId,
      requestType: 'count',
      cost: SERVICE_COST,
      status: 'requested',
    }], { session });

    // Update package
    package.countRequest = {
      requested: true,
      paid: true,
      requestId: packageRequest[0]._id,
    };
    await package.save({ session });

    await session.commitTransaction();

    res.json({
      success: true,
      message: 'Count request created successfully',
      data: {
        requestId: packageRequest[0]._id,
        transactionId: transaction[0]._id,
        remainingBalance: user.walletBalance,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    logger.error('Request count error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create count request',
    });
  } finally {
    session.endSession();
  }
};

/**
 * Update package (warehouse/admin only)
 */
const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { dimensions, weight, insideImageUrl, totalItemsCount } = req.body;

    const package = await Package.findById(id);
    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    // Update fields
    if (dimensions) {
      package.dimensions = { ...package.dimensions, ...dimensions };
    }
    if (weight !== undefined) package.weight = weight;
    if (insideImageUrl) package.insideImageUrl = insideImageUrl;
    if (totalItemsCount !== undefined) package.totalItemsCount = totalItemsCount;

    // Update status based on what was updated
    if (dimensions || weight) {
      if (package.status === 'arrived') {
        package.status = 'measured';
      }
    }
    if (package.shippingCost > 0 && package.status === 'measured') {
      package.status = 'cost_added';
    }

    // If insideImageUrl is updated and there's a picture request, mark it as completed
    if (insideImageUrl && package.pictureRequest.requestId) {
      const pictureRequest = await PackageRequest.findById(package.pictureRequest.requestId);
      if (pictureRequest && pictureRequest.status === 'requested') {
        pictureRequest.status = 'completed';
        pictureRequest.result = { imageUrl: insideImageUrl };
        await pictureRequest.save();

        // Create notification
        const { createNotification } = require('../utils/notifications');
        await createNotification(
          package.userId,
          'package_request_completed',
          'Picture Request Completed',
          'Your picture request has been completed. Check your package details.',
          { packageId: id, requestId: pictureRequest._id }
        );
      }
    }

    // If totalItemsCount is updated and there's a count request, mark it as completed
    if (totalItemsCount !== undefined && package.countRequest.requestId) {
      const countRequest = await PackageRequest.findById(package.countRequest.requestId);
      if (countRequest && countRequest.status === 'requested') {
        countRequest.status = 'completed';
        countRequest.result = { count: totalItemsCount };
        await countRequest.save();

        // Create notification
        const { createNotification } = require('../utils/notifications');
        await createNotification(
          package.userId,
          'package_request_completed',
          'Count Request Completed',
          `Your count request has been completed. Total items: ${totalItemsCount}`,
          { packageId: id, requestId: countRequest._id, count: totalItemsCount }
        );
      }
    }

    await package.save();

    res.json({
      success: true,
      message: 'Package updated successfully',
      data: { package },
    });
  } catch (error) {
    logger.error('Update package error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update package',
    });
  }
};

module.exports = {
  getMyBoxes,
  getBox,
  requestPicture,
  requestCount,
  updatePackage,
};
