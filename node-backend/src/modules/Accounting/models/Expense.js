const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['Salary', 'Utilities', 'Maintenance', 'Supplies', 'Other'],
    },
    amount: {
      type: Number,
      required: true,
    },
    expenseDate: Date,
    approvedBy: String,
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Expense', expenseSchema);
