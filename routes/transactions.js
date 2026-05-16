const express = require('express');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

// Create
router.post('/', auth, async (req, res) => {
  const tx = new Transaction({ ...req.body, userId: req.userId });
  await tx.save();
  res.status(201).json(tx);
});

// Get all for user
router.get('/', auth, async (req, res) => {
  const transactions = await Transaction.find({ userId: req.userId });
  res.json(transactions);
});

module.exports = router;
