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

const categoryCreateRules = [
  body('name')
    .notEmpty().withMessage('The name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The name may not be greater than 50 characters.'),
  body('code')
    .optional({ nullable: true })
    .custom(value => {
      if (value !== null && value !== undefined && value !== '') {
        if (isNaN(value)) {
          throw new Error('The code must be a number.');
        }
      }
      return true;
    }),
  body('type')
    .notEmpty().withMessage('The type field is required.')
    .isString()
    .isLength({ max: 20 }).withMessage('The type may not be greater than 20 characters.'),
];

const categoryUpdateRules = [
  body('name')
    .notEmpty().withMessage('The name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The name may not be greater than 50 characters.'),
  body('code')
    .optional({ nullable: true })
    .custom(value => {
      if (value !== null && value !== undefined && value !== '') {
        if (isNaN(value)) {
          throw new Error('The code must be a number.');
        }
      }
      return true;
    }),
  body('type')
    .notEmpty().withMessage('The type field is required.')
    .isString()
    .isLength({ max: 20 }).withMessage('The type may not be greater than 20 characters.'),
];

module.exports = {
  categoryCreateRules,
  categoryUpdateRules,
  categoryIdParam: validateObjectIdParam('id'),
  paginationRules: validatePagination,
  handleValidation,
};
