const mongoose = require('mongoose');

const accountTransactionDetailSchema = new mongoose.Schema(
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
    accountTransactionsId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountTransaction',
      required: true,
      index: true,
    },
    ledgerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AccountingLedger',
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
    debit: {
      type: Number,
      default: 0.0,
    },
    credit: {
      type: Number,
      default: 0.0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.models.AccountTransactionDetail || mongoose.model('AccountTransactionDetail', accountTransactionDetailSchema);
