const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

const studentCategoryCreateRules = [
  body('name')
    .notEmpty().withMessage('The name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The name may not be greater than 50 characters.'),
];

const studentCategoryUpdateRules = [...studentCategoryCreateRules];
const studentCategoryIdParam = validateObjectIdParam('id');

module.exports = {
  studentCategoryCreateRules,
  studentCategoryUpdateRules,
  studentCategoryIdParam,
  paginationRules: validatePagination,
};
