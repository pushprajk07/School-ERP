const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema(
  {
    instituteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institute',
      required: [true, 'Institute ID is required.'],
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Branch name is required.'],
      trim: true,
    },
    address: {
      type: String,
      default: null,
    },
    phone: {
      type: String,
      default: null,
    },
    email: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      default: '1',
    },
  },
  {
    timestamps: true,
  }
);

branchSchema.index({ instituteId: 1 });

module.exports = mongoose.models.Branch || mongoose.model('Branch', branchSchema);
