const User = require('../models/User');
const generateOTP = require('../utils/generateOTP');
const generateAccountNumber = require('../utils/generateAccountNumber');
const { normalizePhone } = require('../utils/phoneNormalizer');
const { generateAccessToken, generateRefreshToken, hashRefreshToken } = require('../utils/jwt');
const twilio = require('twilio');
const logger = require('../utils/logger');

// Initialize Twilio client if enabled
let twilioClient = null;
if (process.env.TWILIO_ENABLED === 'true') {
  twilioClient = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );
}

/**
 * Send OTP to phone number
 */
const sendOTP = async (req, res) => {
  try {
    const { phone } = req.body;
    const normalizedPhone = normalizePhone(phone);

    // Generate OTP
    const otpCode = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Find or create user
    let user = await User.findOne({ phone: normalizedPhone });

    if (!user) {
      // Generate unique account number
      let accountNumber;
      let isUnique = false;
      let attempts = 0;
      const maxAttempts = 10;

      while (!isUnique && attempts < maxAttempts) {
        // For new users, we need firstName and lastName - use placeholder for now
        // In production, you might want to require registration first
        accountNumber = generateAccountNumber('User', 'Account');
        const exists = await User.findOne({ accountNumber });
        if (!exists) {
          isUnique = true;
        }
        attempts++;
      }

      if (!isUnique) {
        return res.status(500).json({
          success: false,
          message: 'Failed to generate unique account number. Please try again.',
        });
      }

      // Create user with placeholder names (will be updated on registration)
      user = await User.create({
        phone: normalizedPhone,
        firstName: 'User',
        lastName: 'Account',
        accountNumber,
        walletBalance: 0,
        otp: { code: otpCode, expiresAt },
      });
    } else {
      // Update existing user's OTP
      user.otp = { code: otpCode, expiresAt };
      await user.save();
    }

    // Send OTP via Twilio if enabled
    if (twilioClient && process.env.TWILIO_ENABLED === 'true') {
      try {
        await twilioClient.messages.create({
          body: `Your Ababa verification code is: ${otpCode}. Valid for 10 minutes.`,
          from: process.env.TWILIO_FROM_NUMBER,
          to: normalizedPhone,
        });
        logger.info(`OTP sent via Twilio to ${normalizedPhone}`);
      } catch (twilioError) {
        logger.error('Twilio error:', twilioError);
        // Continue even if Twilio fails in development
        if (process.env.NODE_ENV === 'production') {
          throw twilioError;
        }
      }
    }

    // In MOCK_MODE, return OTP in response
    const response = {
      success: true,
      message: 'OTP sent successfully',
    };

    if (process.env.MOCK_MODE === 'true') {
      response.data = { otp: otpCode };
    }

    res.json(response);
  } catch (error) {
    logger.error('Send OTP error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send OTP',
    });
  }
};

/**
 * Verify OTP and return tokens
 */
const verifyOTP = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    const normalizedPhone = normalizePhone(phone);

    const user = await User.findOne({ phone: normalizedPhone });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found. Please request OTP first.',
      });
    }

    // Check OTP
    if (!user.otp || !user.otp.code || !user.otp.expiresAt) {
      return res.status(400).json({
        success: false,
        message: 'No OTP found. Please request a new OTP.',
      });
    }

    if (user.otp.code !== otp) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP',
      });
    }

    if (new Date() > user.otp.expiresAt) {
      return res.status(400).json({
        success: false,
        message: 'OTP has expired. Please request a new one.',
      });
    }

    // Clear OTP
    await user.clearOTP();

    // Generate tokens
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken();
    
    // Calculate refresh token expiry (default 30 days)
    const refreshExpireStr = process.env.JWT_REFRESH_EXPIRE || '30d';
    const days = parseInt(refreshExpireStr.replace('d', ''));
    const refreshTokenExpiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

    // Store refresh token (hashed)
    const hashedRefreshToken = await hashRefreshToken(refreshToken);
    await user.addRefreshToken(hashedRefreshToken, refreshTokenExpiresAt);

    // Return user data (excluding sensitive fields)
    const userData = {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      accountNumber: user.accountNumber,
      role: user.role,
      walletBalance: user.walletBalance,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    res.json({
      success: true,
      message: 'OTP verified successfully',
      data: {
        token: accessToken,
        refreshToken: refreshToken,
        user: userData,
      },
    });
  } catch (error) {
    logger.error('Verify OTP error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify OTP',
    });
  }
};

/**
 * Refresh access token
 */
const refreshToken = async (req, res) => {
  try {
    const { refreshToken: token } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Refresh token is required',
      });
    }

    // Find user with this refresh token
    // Note: This is O(n*m) complexity. For production at scale, consider a separate RefreshToken collection
    const users = await User.find({ 'refreshTokens.0': { $exists: true } });
    let user = null;

    for (const u of users) {
      // Clean expired tokens first
      await u.cleanExpiredRefreshTokens();
      
      for (const rt of u.refreshTokens) {
        try {
          const isValid = await require('../utils/jwt').verifyRefreshToken(token, rt.token);
          if (isValid && rt.expiresAt > new Date()) {
            user = u;
            break;
          }
        } catch (e) {
          // Token doesn't match, continue
        }
      }
      if (user) break;
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired refresh token',
      });
    }

    // Generate new access token
    const accessToken = generateAccessToken(user._id);

    res.json({
      success: true,
      data: {
        token: accessToken,
      },
    });
  } catch (error) {
    logger.error('Refresh token error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to refresh token',
    });
  }
};

/**
 * Register user (update firstName and lastName)
 */
const register = async (req, res) => {
  try {
    const { phone, firstName, lastName } = req.body;
    const normalizedPhone = normalizePhone(phone);

    // Check if user exists
    let user = await User.findOne({ phone: normalizedPhone });

    if (!user) {
      // Generate unique account number
      let accountNumber;
      let isUnique = false;
      let attempts = 0;
      const maxAttempts = 10;

      while (!isUnique && attempts < maxAttempts) {
        accountNumber = generateAccountNumber(firstName, lastName);
        const exists = await User.findOne({ accountNumber });
        if (!exists) {
          isUnique = true;
        }
        attempts++;
      }

      if (!isUnique) {
        return res.status(500).json({
          success: false,
          message: 'Failed to generate unique account number. Please try again.',
        });
      }

      user = await User.create({
        phone: normalizedPhone,
        firstName,
        lastName,
        accountNumber,
        walletBalance: 0,
      });
    } else {
      // Update existing user
      user.firstName = firstName;
      user.lastName = lastName;
      await user.save();
    }

    const userData = {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      accountNumber: user.accountNumber,
      role: user.role,
      walletBalance: user.walletBalance,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    res.json({
      success: true,
      message: 'User registered successfully',
      data: { user: userData },
    });
  } catch (error) {
    logger.error('Register error:', error);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Phone number or account number already exists',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Failed to register user',
    });
  }
};

/**
 * Get current user profile
 */
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-otp -refreshTokens');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      data: { user },
    });
  } catch (error) {
    logger.error('Get me error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get user profile',
    });
  }
};

module.exports = {
  sendOTP,
  verifyOTP,
  refreshToken,
  register,
  getMe,
};
