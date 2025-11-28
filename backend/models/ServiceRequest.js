const mongoose = require('mongoose');

const ServiceRequestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  packageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package',
    required: true
  },
  type: {
    type: String,
    enum: ['picture', 'count'],
    required: true
  },
  price: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'cancelled'],
    default: 'pending'
  },
  notes: String,
  response: String
}, {
  timestamps: true
});

module.exports = mongoose.model('ServiceRequest', ServiceRequestSchema);

