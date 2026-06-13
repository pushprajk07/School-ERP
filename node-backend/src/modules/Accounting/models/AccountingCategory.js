const mongoose = require('mongoose');

const accountingCategorySchema = new mongoose.Schema(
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
      required: true,
      trim: true,
    },
    code: {
      type: String,
      default: null,
    },
    type: {
      type: String,
      required: true,
    },
    nature: {
      type: String,
      enum: ['debit', 'credit'],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

accountingCategorySchema.index({ instituteId: 1, branchId: 1, name: 1 }, { unique: true });

module.exports = mongoose.models.AccountingCategory || mongoose.model('AccountingCategory', accountingCategorySchema);
