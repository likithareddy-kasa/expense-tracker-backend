const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ✅ Updated MongoDB connection (removed deprecated options)
mongoose.connect('mongodb://localhost:27017/expense-tracker')
  .then(() => console.log(" Connected to MongoDB"))
  .catch(err => console.error(err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/transactions', require('./routes/transactions'));
app.use('/api/budget', require('./routes/budget'));
app.use('/api/expenses', require('./routes/expenses'));

app.use("/api/users", userRoutes);

app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));

app.get('/', (req, res) => {
  res.send(' Expense Tracker API is running.');
});
