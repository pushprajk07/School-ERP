const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

/**
 * Matches PHP: Period inline validation in APIPeriodController
 * period: required|max:50
 * serial_no: nullable|numeric
 */
const periodCreateRules = [
  body('period')
    .notEmpty().withMessage('The period field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The period may not be greater than 50 characters.'),
  body('serial_no')
    .optional({ nullable: true })
    .isNumeric().withMessage('The serial_no must be a number.'),
];

const periodUpdateRules = [
  body('period')
    .notEmpty().withMessage('The period field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The period may not be greater than 50 characters.'),
  body('serial_no')
    .optional({ nullable: true })
    .isNumeric().withMessage('The serial_no must be a number.'),
];

const periodIdParam = validateObjectIdParam('id');

module.exports = {
  periodCreateRules,
  periodUpdateRules,
  periodIdParam,
  paginationRules: validatePagination,
};
