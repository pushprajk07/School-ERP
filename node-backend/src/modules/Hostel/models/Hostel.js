const mongoose = require('mongoose');

const hostelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide hostel name'],
    },
    type: {
      type: String,
      enum: ['Boys', 'Girls', 'Mixed'],
    },
    capacity: Number,
    location: String,
    wardenName: String,
    wardenPhone: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hostel', hostelSchema);
