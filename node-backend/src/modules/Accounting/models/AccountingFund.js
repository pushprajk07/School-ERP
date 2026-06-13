const mongoose = require('mongoose');

const accountingFundSchema = new mongoose.Schema(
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
    serial: {
      type: Number,
      default: null,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    cashIn: {
      type: Number,
      default: 0.0,
    },
    cashOut: {
      type: Number,
      default: 0.0,
    },
    balance: {
      type: Number,
      default: 0.0,
    },
  },
  {
    timestamps: true,
  }
);

accountingFundSchema.index({ instituteId: 1, branchId: 1, name: 1 }, { unique: true });

module.exports = mongoose.models.AccountingFund || mongoose.model('AccountingFund', accountingFundSchema);
