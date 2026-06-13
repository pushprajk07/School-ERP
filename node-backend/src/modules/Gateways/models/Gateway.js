const mongoose = require('mongoose');

const gatewaySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide gateway name'],
    },
    gatewayType: {
      type: String,
      enum: ['Payment', 'SMS', 'Email'],
    },
    apiKey: String,
    apiSecret: String,
    isActive: {
      type: Boolean,
      default: true,
    },
    configuration: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Gateway', gatewaySchema);
