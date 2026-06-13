const mongoose = require('mongoose');

const classSchema = new mongoose.Schema(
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
    className: {
      type: String,
      required: [true, 'Class name is required.'],
      maxlength: [20, 'Class name cannot exceed 20 characters.'],
      trim: true,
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

classSchema.index({ instituteId: 1, branchId: 1 });
classSchema.index(
  { className: 1, instituteId: 1, branchId: 1 },
  { unique: true }
);

module.exports = mongoose.model('Class', classSchema);
