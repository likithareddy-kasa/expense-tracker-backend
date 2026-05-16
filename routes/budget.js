// routes/budget.js
const express = require("express");
const router = express.Router();
const Budget = require("../models/Budget");
const verifyToken = require("../middleware/verifyToken");

// Save new budget
router.post("/", verifyToken, async (req, res) => {
  try {
    const { amount, startDate, endDate } = req.body;
    const existing = await Budget.findOne({ userId: req.userId });
    if (existing) await Budget.findByIdAndDelete(existing._id);

    const newBudget = new Budget({
      userId: req.userId,
      amount,
      startDate,
      endDate,
    });
    await newBudget.save();
    res.json({ message: "Budget saved successfully" });
  } catch (err) {
    console.error("Budget save error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get user budget
router.get("/", verifyToken, async (req, res) => {
  try {
    const budget = await Budget.findOne({ userId: req.userId });
    res.json(budget);
  } catch (err) {
    res.status(500).json({ message: "Error fetching budget" });
  }
});

module.exports = router;
