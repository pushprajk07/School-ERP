const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

const branchCreateRules = [
  body('name')
    .notEmpty().withMessage('The name field is required.')
    .isString()
    .isLength({ max: 191 }).withMessage('The name may not be greater than 191 characters.'),
  body('address').optional({ nullable: true }).isString(),
  body('phone').optional({ nullable: true }).isString(),
  body('email').optional({ nullable: true }).isEmail().withMessage('Invalid email format.'),
];

const branchUpdateRules = [...branchCreateRules];
const branchIdParam = validateObjectIdParam('id');

module.exports = {
  branchCreateRules,
  branchUpdateRules,
  branchIdParam,
  paginationRules: validatePagination,
};
