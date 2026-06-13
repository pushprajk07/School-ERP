const { body } = require('express-validator');
const { handleValidation } = require('./validationMiddleware');

const regularTransactionRules = [
  body('payment_method_id')
    .notEmpty().withMessage('The payment method id field is required.')
    .isMongoId().withMessage('Invalid payment method ledger format.'),
  body('fund_id')
    .notEmpty().withMessage('The fund id field is required.')
    .isMongoId().withMessage('Invalid fund format.'),
  body('transaction_date')
    .notEmpty().withMessage('The transaction date field is required.')
    .isISO8601().withMessage('The transaction date must be a valid ISO8601 date.'),
  body('type')
    .notEmpty().withMessage('The type field is required.')
    .isIn(['payment', 'receipt']).withMessage('Transaction type must be payment or receipt.'),
  body('ledger_ids')
    .notEmpty().withMessage('ledger_ids must be provided.')
    .isArray({ min: 1 }).withMessage('ledger_ids must be a non-empty array.')
    .custom((arr) => arr.every(id => typeof id === 'string' && id.match(/^[0-9a-fA-F]{24}$/))).withMessage('Every ledger ID must be a valid Mongo ObjectId.'),
  body('amounts')
    .notEmpty().withMessage('amounts must be provided.')
    .isArray({ min: 1 }).withMessage('amounts must be a non-empty array.')
    .custom((arr, { req }) => {
      if (!req.body.ledger_ids || arr.length !== req.body.ledger_ids.length) {
        throw new Error('ledger_ids and amounts arrays must have the same length.');
      }
      return arr.every(val => !isNaN(val) && parseFloat(val) >= 0);
    }).withMessage('Every amount must be a non-negative number.'),
  body('reference').optional({ nullable: true }).isString(),
  body('description').optional({ nullable: true }).isString(),
];

const contraTransferRules = [
  body('payment_method_id')
    .notEmpty().withMessage('The payment method id field is required.')
    .isMongoId().withMessage('Invalid source payment method ledger format.'),
  body('payment_method_to_id')
    .notEmpty().withMessage('The payment method to id field is required.')
    .isMongoId().withMessage('Invalid destination payment method ledger format.'),
  body('amount')
    .notEmpty().withMessage('The amount field is required.')
    .isNumeric().withMessage('The amount must be a number.')
    .custom(val => parseFloat(val) > 0).withMessage('The amount must be greater than 0.'),
  body('transaction_date')
    .notEmpty().withMessage('The transaction date field is required.')
    .isISO8601().withMessage('The transaction date must be a valid ISO8601 date.'),
  body('type')
    .notEmpty().withMessage('The type field is required.')
    .equals('contra').withMessage('Transaction type must be contra.'),
  body('reference').optional({ nullable: true }).isString(),
  body('description').optional({ nullable: true }).isString(),
];

const journalTransferRules = [
  body('fund_id')
    .notEmpty().withMessage('The fund id field is required.')
    .isMongoId().withMessage('Invalid fund format.'),
  body('cash_ledger_id')
    .notEmpty().withMessage('The cash ledger id field is required.')
    .isMongoId().withMessage('Invalid cash ledger format.'),
  body('cash_debit')
    .optional({ nullable: true })
    .isNumeric().withMessage('The cash debit must be a number.'),
  body('cash_credit')
    .optional({ nullable: true })
    .isNumeric().withMessage('The cash credit must be a number.'),
  body('transaction_date')
    .notEmpty().withMessage('The transaction date field is required.')
    .isISO8601().withMessage('The transaction date must be a valid ISO8601 date.'),
  body('type')
    .notEmpty().withMessage('The type field is required.')
    .equals('journal').withMessage('Transaction type must be journal.'),
  body('ledger_ids')
    .notEmpty().withMessage('ledger_ids must be provided.')
    .isArray({ min: 1 }).withMessage('ledger_ids must be a non-empty array.')
    .custom((arr) => arr.every(id => typeof id === 'string' && id.match(/^[0-9a-fA-F]{24}$/))).withMessage('Every ledger ID must be a valid Mongo ObjectId.'),
  body('debits')
    .optional({ nullable: true })
    .isArray().withMessage('debits must be an array.'),
  body('credits')
    .optional({ nullable: true })
    .isArray().withMessage('credits must be an array.'),
  body('reference').optional({ nullable: true }).isString(),
  body('description').optional({ nullable: true }).isString(),
];

const fundTransferRules = [
  body('fund_id')
    .notEmpty().withMessage('The fund id field is required.')
    .isMongoId().withMessage('Invalid source fund format.'),
  body('fund_to_id')
    .notEmpty().withMessage('The fund to id field is required.')
    .isMongoId().withMessage('Invalid destination fund format.'),
  body('amount')
    .notEmpty().withMessage('The amount field is required.')
    .isNumeric().withMessage('The amount must be a number.')
    .custom(val => parseFloat(val) > 0).withMessage('The amount must be greater than 0.'),
  body('transaction_date')
    .notEmpty().withMessage('The transaction date field is required.')
    .isISO8601().withMessage('The transaction date must be a valid ISO8601 date.'),
  body('type')
    .notEmpty().withMessage('The type field is required.')
    .equals('fund_transfer').withMessage('Transaction type must be fund_transfer.'),
  body('reference').optional({ nullable: true }).isString(),
  body('description').optional({ nullable: true }).isString(),
];

module.exports = {
  regularTransactionRules,
  contraTransferRules,
  journalTransferRules,
  fundTransferRules,
  handleValidation,
};
