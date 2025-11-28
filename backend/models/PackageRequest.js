const mongoose = require('mongoose');

const packageRequestSchema = new mongoose.Schema({
  packageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package',
    required: [true, 'Package ID is required'],
    index: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Customer ID is required'],
    index: true,
  },
  requestType: {
    type: String,
    enum: ['picture', 'count'],
    required: [true, 'Request type is required'],
  },
  cost: {
    type: Number,
    required: [true, 'Cost is required'],
    min: 0,
  },
  status: {
    type: String,
    enum: ['requested', 'in_progress', 'completed', 'cancelled'],
    default: 'requested',
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  result: {
    imageUrl: {
      type: String,
      default: null,
    },
    count: {
      type: Number,
      default: null,
    },
    notes: {
      type: String,
      default: null,
    },
  },
}, {
  timestamps: true,
});

// Indexes
packageRequestSchema.index({ packageId: 1 });
packageRequestSchema.index({ customerId: 1 });
packageRequestSchema.index({ status: 1 });
packageRequestSchema.index({ requestType: 1 });

module.exports = mongoose.model('PackageRequest', packageRequestSchema);
