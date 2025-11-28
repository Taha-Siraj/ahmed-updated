const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    index: true,
    trim: true,
  },
  accountNumber: {
    type: String,
    required: [true, 'Account number is required'],
    unique: true,
    index: true,
    trim: true,
  },
  role: {
    type: String,
    enum: ['customer', 'admin', 'warehouse'],
    default: 'customer',
  },
  walletBalance: {
    type: Number,
    default: 0,
    min: 0,
  },
  otp: {
    code: {
      type: String,
      default: null,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
  },
  refreshTokens: [{
    token: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }],
}, {
  timestamps: true,
});

// Indexes
userSchema.index({ phone: 1 }, { unique: true });
userSchema.index({ accountNumber: 1 }, { unique: true });

// Method to clear OTP
userSchema.methods.clearOTP = function() {
  this.otp = { code: null, expiresAt: null };
  return this.save();
};

// Method to add refresh token
userSchema.methods.addRefreshToken = function(token, expiresAt) {
  this.refreshTokens.push({ token, expiresAt });
  // Keep only last 5 refresh tokens
  if (this.refreshTokens.length > 5) {
    this.refreshTokens = this.refreshTokens.slice(-5);
  }
  return this.save();
};

// Method to remove refresh token
userSchema.methods.removeRefreshToken = function(token) {
  this.refreshTokens = this.refreshTokens.filter(rt => rt.token !== token);
  return this.save();
};

// Method to clean expired refresh tokens
userSchema.methods.cleanExpiredRefreshTokens = function() {
  const now = new Date();
  this.refreshTokens = this.refreshTokens.filter(rt => rt.expiresAt > now);
  return this.save();
};

module.exports = mongoose.model('User', userSchema);
