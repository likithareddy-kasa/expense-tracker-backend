const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const Expense = require('../models/expenses');

// ✅ Fetch all expenses and incomes for logged-in user
router.get('/', verifyToken, async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.userId });
    res.json(expenses);
  } catch (err) {
    console.error('Error fetching expenses:', err);
    res.status(500).json({ message: 'Server error fetching expenses' });
  }
});

// ✅ Add a new income or expense
router.post('/add', verifyToken, async (req, res) => {
  try {
    const { title, amount, category, date, type } = req.body;

    if (!title || !amount || !type) {
      return res.status(400).json({ message: 'Title, amount, and type are required' });
    }

    const newExpense = new Expense({
      title,
      amount,
      category,
      date: date || new Date(),
      type, // ✅ store whether it’s 'income' or 'expense'
      userId: req.userId,
    });

    await newExpense.save();
    res.status(201).json({ message: 'Expense added successfully', newExpense });
  } catch (err) {
    console.error('Error adding expense:', err);
    res.status(500).json({ message: 'Server error adding expense' });
  }
});

module.exports = router;
