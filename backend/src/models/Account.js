const mongoose = require('mongoose');

const AccountSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  account_number: {
    type: String,
    required: true,
    unique: true,
    default: () => Math.floor(1000000000 + Math.random() * 9000000000).toString()
  },
  balance: {
    type: Number,
    required: true,
    default: 0.0
  },
  type: {
    type: String,
    enum: ['savings', 'checking'],
    default: 'checking'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Account', AccountSchema);
