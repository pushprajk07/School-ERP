const mongoose = require('mongoose');

const accountTransactionSchema = new mongoose.Schema(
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
    voucherId: {
      type: String,
      required: true,
      index: true,
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingCategory',
      default: null,
    },
    fundId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingFund',
      default: null,
    },
    fundToId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingFund',
      default: null,
    },
    paymentMethodId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingLedger',
      default: null,
    },
    paymentMethodToId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingLedger',
      default: null,
    },
    transactionDate: {
      type: Date,
      required: true,
    },
    type: {
      type: String,
      enum: ['payment', 'receipt', 'contra', 'fund_transfer', 'journal'],
      required: true,
    },
    reference: {
      type: String,
      default: null,
    },
    description: {
      type: String,
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

accountTransactionSchema.index({ voucherId: 1, fundId: 1 });

module.exports = mongoose.models.AccountTransaction || mongoose.model('AccountTransaction', accountTransactionSchema);
