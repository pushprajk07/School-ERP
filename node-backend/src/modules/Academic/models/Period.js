const mongoose = require('mongoose');

const periodSchema = new mongoose.Schema(
  {
    instituteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institute',
      required: [true, 'Institute ID is required.'],
      index: true,
    },
    branchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Branch',
      required: [true, 'Branch ID is required.'],
      index: true,
    },
    period: {
      type: String,
      required: [true, 'Period is required.'],
      maxlength: [50, 'Period cannot exceed 50 characters.'],
      trim: true,
    },
    serialNo: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

periodSchema.index({ instituteId: 1, branchId: 1 });

module.exports = mongoose.model('Period', periodSchema);
