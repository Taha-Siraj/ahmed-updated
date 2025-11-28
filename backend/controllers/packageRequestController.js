const PackageRequest = require('../models/PackageRequest');
const Package = require('../models/Package');
const logger = require('../utils/logger');

/**
 * Get package requests (warehouse/admin)
 */
const getPackageRequests = async (req, res) => {
  try {
    const { status, requestType, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const query = {};
    if (status) query.status = status;
    if (requestType) query.requestType = requestType;

    const [requests, total] = await Promise.all([
      PackageRequest.find(query)
        .populate('packageId', 'trackingNumber status')
        .populate('customerId', 'firstName lastName phone accountNumber')
        .populate('assignedTo', 'firstName lastName')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      PackageRequest.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        requests,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    logger.error('Get package requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch package requests',
    });
  }
};

/**
 * Complete package request
 */
const completePackageRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { imageUrl, count, notes } = req.body;

    const request = await PackageRequest.findById(id)
      .populate('packageId')
      .populate('customerId');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Package request not found',
      });
    }

    if (request.status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Request is already completed',
      });
    }

    // Validate result based on request type
    if (request.requestType === 'picture' && !imageUrl) {
      return res.status(400).json({
        success: false,
        message: 'imageUrl is required for picture requests',
      });
    }

    if (request.requestType === 'count' && count === undefined) {
      return res.status(400).json({
        success: false,
        message: 'count is required for count requests',
      });
    }

    // Update request
    request.status = 'completed';
    request.result = {
      imageUrl: imageUrl || request.result?.imageUrl,
      count: count !== undefined ? count : request.result?.count,
      notes: notes || request.result?.notes,
    };
    await request.save();

    // Update package if needed
    const package = request.packageId;
    if (request.requestType === 'picture' && imageUrl) {
      package.insideImageUrl = imageUrl;
    }
    if (request.requestType === 'count' && count !== undefined) {
      package.totalItemsCount = count;
    }
    await package.save();

    // Create notification
    const { createNotification } = require('../utils/notifications');
    await createNotification(
      request.customerId._id,
      'package_request_completed',
      `${request.requestType === 'picture' ? 'Picture' : 'Count'} Request Completed`,
      `Your ${request.requestType} request has been completed.`,
      { packageId: package._id, requestId: request._id, result: request.result }
    );

    res.json({
      success: true,
      message: 'Package request completed successfully',
      data: { request },
    });
  } catch (error) {
    logger.error('Complete package request error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to complete package request',
    });
  }
};

module.exports = {
  getPackageRequests,
  completePackageRequest,
};

