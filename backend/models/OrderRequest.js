const mongoose = require('mongoose');

const OrderRequestSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Customer ID is required']
  },
  productImageURL: {
    type: String,
    required: [true, 'Product image is required']
  },
  productLink: {
    type: String,
    required: [true, 'Product link is required'],
    trim: true
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1']
  },
  notes: {
    type: String,
    trim: true,
    default: ''
  },
  // Admin fields
  productCost: {
    type: Number,
    default: null
  },
  shippingCost: {
    type: Number,
    default: null
  },
  serviceFee: {
    type: Number,
    default: null
  },
  finalTotal: {
    type: Number,
    default: null
  },
  status: {
    type: String,
    enum: ['pending', 'quoted', 'approved', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

// Index for faster queries
OrderRequestSchema.index({ customerId: 1, createdAt: -1 });
OrderRequestSchema.index({ status: 1 });

module.exports = mongoose.model('OrderRequest', OrderRequestSchema);
