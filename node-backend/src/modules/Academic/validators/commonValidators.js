const { param, query } = require('express-validator');

/**
 * Reusable validation chains used across Academic module validators.
 */

/** Validate a MongoDB ObjectId route parameter */
const validateObjectIdParam = (paramName = 'id') =>
  param(paramName)
    .isMongoId()
    .withMessage(`Invalid ${paramName} format.`);

/** Validate pagination query params */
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

/** Validate sort_order query param */
const validateSortOrder = query('sort_order')
  .optional()
  .isIn(['asc', 'desc', 'ASC', 'DESC'])
  .withMessage('sort_order must be asc or desc.');

module.exports = {
  validateObjectIdParam,
  validatePagination,
  validateSortOrder,
};
