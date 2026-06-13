const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    feeType: {
      type: String,
      enum: ['Tuition', 'Transport', 'Hostel', 'Other'],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    dueDate: Date,
    paidDate: Date,
    status: {
      type: String,
      enum: ['Pending', 'Partial', 'Paid'],
      default: 'Pending',
    },
    remarks: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Fee', feeSchema);
