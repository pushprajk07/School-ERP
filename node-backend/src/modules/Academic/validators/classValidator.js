const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

/**
 * Matches PHP: ClassCreateRequest
 * class_name: required|max:20
 */
const classCreateRules = [
  body('class_name')
    .notEmpty().withMessage('The class name field is required.')
    .isString()
    .isLength({ max: 20 }).withMessage('The class name may not be greater than 20 characters.'),
];

const classUpdateRules = [...classCreateRules];
const classIdParam = validateObjectIdParam('id');

module.exports = {
  classCreateRules,
  classUpdateRules,
  classIdParam,
  paginationRules: validatePagination,
};
