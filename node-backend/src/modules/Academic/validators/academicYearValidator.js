const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

/**
 * Validation rules for AcademicYear.
 * Matches PHP: AcademicYearCreateRequest
 */
const academicYearCreateRules = [
  body('session')
    .notEmpty().withMessage('The session field is required.')
    .isString()
    .isLength({ max: 20 }).withMessage('The session may not be greater than 20 characters.'),
  body('year')
    .notEmpty().withMessage('The year field is required.'),
];

const academicYearUpdateRules = [...academicYearCreateRules];

const academicYearIdParam = validateObjectIdParam('id');

module.exports = {
  academicYearCreateRules,
  academicYearUpdateRules,
  academicYearIdParam,
  paginationRules: validatePagination,
};
