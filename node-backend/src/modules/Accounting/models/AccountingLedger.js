const mongoose = require('mongoose');

const accountingLedgerSchema = new mongoose.Schema(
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
    ledgerName: {
      type: String,
      required: true,
      trim: true,
    },
    accountingCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingCategory',
      required: true,
      index: true,
    },
    accountingGroupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingGroup',
      required: true,
      index: true,
    },
    balance: {
      type: Number,
      default: 0.0,
    },
    type: {
      type: String,
      enum: ['payment', 'default'],
      default: 'default',
    },
  },
  {
    timestamps: true,
  }
);

accountingLedgerSchema.index({ instituteId: 1, branchId: 1, ledgerName: 1 }, { unique: true });

module.exports = mongoose.models.AccountingLedger || mongoose.model('AccountingLedger', accountingLedgerSchema);
