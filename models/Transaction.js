const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: String, // income or expense
  amount: Number,
  category: String,
  note: String,
  date: Date
});

module.exports = mongoose.model('Transaction', transactionSchema);
