const mongoose = require('mongoose');

const OrderyySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  link: {
    type: String,
    required: true
  },
  image: {
    type: String
  },
  details: {
    type: String
  },
  quantity: {
    type: Number,
    required: true,
    default: 1
  },
  adminTotal: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['pending', 'admin-priced', 'approved', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Orderyy', OrderyySchema);

