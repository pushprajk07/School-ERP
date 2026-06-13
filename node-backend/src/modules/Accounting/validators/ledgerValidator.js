const { body, param, query } = require('express-validator');
const { handleValidation } = require('./validationMiddleware');

const validateObjectIdParam = (paramName = 'id') =>
  param(paramName)
    .isMongoId()
    .withMessage(`Invalid ${paramName} format.`);

const validatePagination = [
  query('per_page')
    .optional()
    .isInt({ min: 1, max: 500 })
    .withMessage('per_page must be between 1 and 500.')
    .toInt(),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('page must be a positive integer.')
    .toInt(),
];

const ledgerCreateRules = [
  body('ledger_name')
    .notEmpty().withMessage('The ledger name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The ledger name may not be greater than 50 characters.'),
  body('accounting_category_id')
    .notEmpty().withMessage('The accounting category id field is required.')
    .isMongoId().withMessage('Invalid accounting category id format.'),
  body('accounting_group_id')
    .notEmpty().withMessage('The accounting group id field is required.')
    .isMongoId().withMessage('Invalid accounting group id format.'),
];

const ledgerUpdateRules = [
  body('ledger_name')
    .notEmpty().withMessage('The ledger name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The ledger name may not be greater than 50 characters.'),
  body('accounting_category_id')
    .notEmpty().withMessage('The accounting category id field is required.')
    .isMongoId().withMessage('Invalid accounting category id format.'),
  body('accounting_group_id')
    .notEmpty().withMessage('The accounting group id field is required.')
    .isMongoId().withMessage('Invalid accounting group id format.'),
];

module.exports = {
  ledgerCreateRules,
  ledgerUpdateRules,
  ledgerIdParam: validateObjectIdParam('id'),
  paginationRules: validatePagination,
  handleValidation,
};
