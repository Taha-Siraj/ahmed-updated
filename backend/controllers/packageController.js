const Package = require('../models/Package');
const PackageRequest = require('../models/PackageRequest');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const { sequelize } = require('../config/database');
const { Op } = require('sequelize');

// Get all packages for user
exports.getPackages = async (req, res, next) => {
  try {
    const packages = await Package.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: packages,
    });
  } catch (error) {
    next(error);
  }
};

// Get single package
exports.getPackage = async (req, res, next) => {
  try {
    const package = await Package.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!package) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    res.json({
      success: true,
      data: package,
    });
  } catch (error) {
    next(error);
  }
};

// Create package request (picture or count)
exports.createPackageRequest = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { requestType } = req.body;
    const packageId = req.params.id;
    const cost = requestType === 'picture' ? 1.0 : 1.0; // Configurable

    const package = await Package.findOne({
      where: { id: packageId, userId: req.user.id },
      transaction: t,
    });

    if (!package) {
      await t.rollback();
      return res.status(404).json({
        success: false,
        message: 'Package not found',
      });
    }

    // Check if already paid
    if (
      (requestType === 'picture' && package.pictureRequestPaid) ||
      (requestType === 'count' && package.countRequestPaid)
    ) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: 'Service already paid for',
      });
    }

    // Check wallet balance
    const user = await User.findByPk(req.user.id, { transaction: t });
    if (parseFloat(user.walletBalance) < cost) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: 'Insufficient wallet balance',
      });
    }

    // Deduct from wallet
    user.walletBalance = parseFloat(user.walletBalance) - cost;
    await user.save({ transaction: t });

    // Create transaction record
    await Transaction.create(
      {
        userId: req.user.id,
        type: 'debit',
        amount: cost,
        reference: `${requestType} request for package ${package.trackingNumber}`,
        meta: { packageId, requestType },
      },
      { transaction: t }
    );

    // Create package request
    await PackageRequest.create(
      {
        packageId,
        userId: req.user.id,
        requestType,
        cost,
        status: 'pending',
      },
      { transaction: t }
    );

    // Update package
    if (requestType === 'picture') {
      package.pictureRequest = true;
      package.pictureRequestPaid = true;
    } else {
      package.countRequest = true;
      package.countRequestPaid = true;
    }
    await package.save({ transaction: t });

    await t.commit();

    res.json({
      success: true,
      message: 'Request created successfully',
    });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};
