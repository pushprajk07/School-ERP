const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema(
  {
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    issueDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: Date,
    returnDate: Date,
    status: {
      type: String,
      enum: ['Issued', 'Returned', 'Overdue'],
      default: 'Issued',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Issue', issueSchema);
