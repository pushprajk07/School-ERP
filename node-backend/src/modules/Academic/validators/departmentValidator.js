const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

/**
 * Matches PHP: DepartmentCreateRequest
 * department_name: required|string|max:30|unique per institute+branch (handled in controller)
 * priority: nullable|numeric
 */
const departmentCreateRules = [
  body('department_name')
    .notEmpty().withMessage('The department name field is required.')
    .isString()
    .isLength({ max: 30 }).withMessage('The department name may not be greater than 30 characters.'),
  body('priority')
    .optional({ nullable: true })
    .isNumeric().withMessage('The priority must be a number.'),
];

/**
 * Matches PHP: DepartmentUpdateRequest
 */
const departmentUpdateRules = [
  body('department_name')
    .notEmpty().withMessage('The department name field is required.')
    .isString()
    .isLength({ max: 30 }).withMessage('The department name may not be greater than 30 characters.'),
  body('priority')
    .optional({ nullable: true })
    .isNumeric().withMessage('The priority must be a number.'),
];

const departmentIdParam = validateObjectIdParam('id');

module.exports = {
  departmentCreateRules,
  departmentUpdateRules,
  departmentIdParam,
  paginationRules: validatePagination,
};
