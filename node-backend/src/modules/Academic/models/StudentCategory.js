const mongoose = require('mongoose');

const studentCategorySchema = new mongoose.Schema(
  {
    instituteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institute',
      required: true,
      index: true,
    },
    branchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Branch',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Category name is required.'],
      maxlength: [50, 'Category name cannot exceed 50 characters.'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

studentCategorySchema.index({ instituteId: 1, branchId: 1 });
studentCategorySchema.index(
  { name: 1, instituteId: 1, branchId: 1 },
  { unique: true }
);

module.exports = mongoose.model('StudentCategory', studentCategorySchema);
