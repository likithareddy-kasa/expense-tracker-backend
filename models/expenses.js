const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String },
  date: { type: Date, default: Date.now },
  type: { type: String, enum: ['income', 'expense'], required: true } // ✅ crucial field
});

module.exports = mongoose.model('Expense', expenseSchema);
