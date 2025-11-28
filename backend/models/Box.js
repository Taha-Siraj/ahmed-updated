const mongoose = require('mongoose');

const BoxSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Customer ID is required']
  },
  trackingNumber: {
    type: String,
    required: [true, 'Tracking number is required'],
    unique: true,
    trim: true
  },
  outsideImageURL: {
    type: String,
    default: null
  },
  insideImageURL: {
    type: String,
    default: null
  },
  dimensions: {
    w: {
      type: Number,
      default: null
    },
    h: {
      type: Number,
      default: null
    },
    l: {
      type: Number,
      default: null
    }
  },
  weight: {
    type: Number,
    default: null
  },
  shippingCost: {
    type: Number,
    default: null
  },
  status: {
    type: String,
    enum: ['arrived', 'measured', 'cost-added', 'completed'],
    default: 'arrived'
  },
  // Paid services
  pictureRequest: {
    type: Boolean,
    default: false
  },
  countRequest: {
    type: Boolean,
    default: false
  },
  pictureRequestCost: {
    type: Number,
    default: 1 // Default 1 USD
  },
  countRequestCost: {
    type: Number,
    default: 1 // Default 1 USD
  },
  pictureRequestPaid: {
    type: Boolean,
    default: false
  },
  countRequestPaid: {
    type: Boolean,
    default: false
  },
  totalItemsCount: {
    type: Number,
    default: null
  }
}, {
  timestamps: true
});

// Index for faster queries
BoxSchema.index({ customerId: 1, createdAt: -1 });
BoxSchema.index({ trackingNumber: 1 });

module.exports = mongoose.model('Box', BoxSchema);
