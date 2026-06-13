const mongoose = require('mongoose');

const instituteSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide institute name'],
      trim: true,
    },
    domain: {
      type: String,
      required: [true, 'Please provide institute domain'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    phone: String,
    address: String,
    logo: String,
    status: {
      type: String,
      enum: ['pending', 'active', 'inactive', 'suspended'],
      default: 'active',
    },
    subscriptionPlan: {
      type: String,
      enum: ['free', 'basic', 'premium', 'enterprise'],
      default: 'free',
    },
    subscriptionExpiresAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Institute', instituteSchema);
