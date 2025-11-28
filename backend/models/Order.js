const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true,
  },
  images: [{
    type: String,
    required: true,
  }],
  productLink: {
    type: String,
    required: [true, 'Product link is required'],
    trim: true,
  },
  description: {
    type: String,
    default: '',
    trim: true,
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: 1,
  },
  requestedPrice: {
    type: Number,
    default: null,
    min: 0,
  },
  quotedPrice: {
    type: Number,
    default: null,
    min: 0,
  },
  status: {
    type: String,
    enum: ['pending', 'quoted', 'placed', 'cancelled'],
    default: 'pending',
  },
}, {
  timestamps: true,
});

// Indexes
orderSchema.index({ userId: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Order', orderSchema);
