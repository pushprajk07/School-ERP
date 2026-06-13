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

const fundCreateRules = [
  body('name')
    .notEmpty().withMessage('The name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The name may not be greater than 50 characters.'),
  body('serial')
    .optional({ nullable: true })
    .custom(value => {
      if (value !== null && value !== undefined && value !== '') {
        if (isNaN(value)) {
          throw new Error('The serial must be a number.');
        }
      }
      return true;
    }),
];

const fundUpdateRules = [
  body('name')
    .notEmpty().withMessage('The name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The name may not be greater than 50 characters.'),
  body('serial')
    .optional({ nullable: true })
    .custom(value => {
      if (value !== null && value !== undefined && value !== '') {
        if (isNaN(value)) {
          throw new Error('The serial must be a number.');
        }
      }
      return true;
    }),
];

module.exports = {
  fundCreateRules,
  fundUpdateRules,
  fundIdParam: validateObjectIdParam('id'),
  paginationRules: validatePagination,
  handleValidation,
};
