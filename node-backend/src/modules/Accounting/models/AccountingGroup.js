const mongoose = require('mongoose');

const accountingGroupSchema = new mongoose.Schema(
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
    accountingCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingCategory',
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
  },
  {
    timestamps: true,
  }
);

accountingGroupSchema.index(
  { instituteId: 1, branchId: 1, accountingCategoryId: 1, name: 1 },
  { unique: true }
);

module.exports = mongoose.models.AccountingGroup || mongoose.model('AccountingGroup', accountingGroupSchema);
