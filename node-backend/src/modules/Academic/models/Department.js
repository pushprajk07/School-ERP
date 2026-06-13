const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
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
    departmentName: {
      type: String,
      required: [true, 'Department name is required.'],
      maxlength: [30, 'Department name cannot exceed 30 characters.'],
      trim: true,
    },
    slug: {
      type: String,
      default: null,
    },
    priority: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
  }
);

departmentSchema.index({ instituteId: 1, branchId: 1 });
departmentSchema.index(
  { departmentName: 1, instituteId: 1, branchId: 1 },
  { unique: true }
);

module.exports = mongoose.model('Department', departmentSchema);
