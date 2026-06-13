const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: true,
    },
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hostel',
      required: true,
    },
    capacity: Number,
    occupiedBeds: {
      type: Number,
      default: 0,
    },
    studentIds: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
    }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Room', roomSchema);
