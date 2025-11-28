const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true,
  },
  trackingNumber: {
    type: String,
    required: [true, 'Tracking number is required'],
    unique: true,
    index: true,
    trim: true,
  },
  externalImageUrl: {
    type: String,
    default: null,
  },
  insideImageUrl: {
    type: String,
    default: null,
  },
  dimensions: {
    length: {
      type: Number,
      default: null,
    },
    width: {
      type: Number,
      default: null,
    },
    height: {
      type: Number,
      default: null,
    },
  },
  weight: {
    type: Number,
    default: null,
  },
  shippingCost: {
    type: Number,
    default: 0,
    min: 0,
  },
  status: {
    type: String,
    enum: ['pending', 'arrived', 'measured', 'cost_added', 'ready_to_ship', 'completed'],
    default: 'pending',
  },
  pictureRequest: {
    requested: {
      type: Boolean,
      default: false,
    },
    paid: {
      type: Boolean,
      default: false,
    },
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PackageRequest',
      default: null,
    },
  },
  countRequest: {
    requested: {
      type: Boolean,
      default: false,
    },
    paid: {
      type: Boolean,
      default: false,
    },
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PackageRequest',
      default: null,
    },
  },
  totalItemsCount: {
    type: Number,
    default: null,
  },
}, {
  timestamps: true,
});

// Indexes
packageSchema.index({ userId: 1 });
packageSchema.index({ trackingNumber: 1 }, { unique: true });
packageSchema.index({ status: 1 });

module.exports = mongoose.model('Package', packageSchema);
