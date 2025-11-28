const User = require('../models/User');

// @desc    Get current user profile
// @route   GET /api/users/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User profile retrieved successfully',
      data: {
        user: {
          id: user._id,
          firstName: user.firstName,
          secondName: user.secondName,
          phone: user.phone,
          accountNumber: user.accountNumber,
          role: user.role,
          balance: user.balance
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private (Admin/Warehouse or own profile)
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if user has access (customer can only see their own, admin/warehouse can see all)
    if (req.user.role === 'customer' && user._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User retrieved successfully',
      data: {
        user: {
          id: user._id,
          firstName: user.firstName,
          secondName: user.secondName,
          phone: user.phone,
          accountNumber: user.accountNumber,
          role: user.role,
          balance: user.balance
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user balance (Admin only)
// @route   PATCH /api/users/update-balance
// @access  Private (Admin)
exports.updateBalance = async (req, res, next) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || amount === undefined) {
      return res.status(400).json({
        success: false,
        message: 'User ID and amount are required'
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.balance = amount;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Balance updated successfully',
      data: {
        user: {
          id: user._id,
          accountNumber: user.accountNumber,
          balance: user.balance
        }
      }
    });
  } catch (error) {
    next(error);
  }
};
