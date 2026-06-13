const mongoose = require('mongoose');

const parentSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'Please provide first name'],
    },
    lastName: {
      type: String,
      required: [true, 'Please provide last name'],
    },
    email: {
      type: String,
      unique: true,
      sparse: true,
    },
    phone: {
      type: String,
      required: true,
    },
    relationship: {
      type: String,
      enum: ['Father', 'Mother', 'Guardian', 'Other'],
    },
    occupation: String,
    studentIds: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
    }],
    address: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Parent', parentSchema);
