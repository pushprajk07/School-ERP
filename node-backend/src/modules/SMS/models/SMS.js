const mongoose = require('mongoose');

const smsSchema = new mongoose.Schema(
  {
    recipientPhone: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    smsType: {
      type: String,
      enum: ['Attendance', 'Fee', 'Assignment', 'General'],
    },
    status: {
      type: String,
      enum: ['Pending', 'Sent', 'Failed'],
      default: 'Pending',
    },
    sentDate: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('SMS', smsSchema);
