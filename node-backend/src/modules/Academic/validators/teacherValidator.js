const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

/**
 * Matches PHP: APITeacherController::store() validation
 */
const teacherCreateRules = [
  body('name')
    .notEmpty().withMessage('The name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The name may not be greater than 50 characters.'),
  body('phone')
    .notEmpty().withMessage('The phone field is required.')
    .isNumeric().withMessage('The phone must be a number.'),
  body('password')
    .notEmpty().withMessage('The password field is required.')
    .isString()
    .isLength({ min: 6 }).withMessage('The password must be at least 6 characters.'),
  body('password_confirmation')
    .notEmpty().withMessage('The password confirmation field is required.')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('The password confirmation does not match.');
      }
      return true;
    }),
  body('designation')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('birthday').optional({ nullable: true }),
  body('gender')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('religion')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('sl')
    .optional({ nullable: true })
    .isInt().withMessage('The sl must be an integer.'),
  body('role_id')
    .notEmpty().withMessage('The role id field is required.')
    .isMongoId().withMessage('Invalid role_id format.'),
  body('blood')
    .optional({ nullable: true })
    .isString(),
  body('address').optional({ nullable: true }),
  body('email')
    .optional({ nullable: true })
    .isEmail().withMessage('The email must be a valid email address.')
    .isLength({ max: 50 }),
];

/**
 * Matches PHP: APITeacherController::update() validation
 */
const teacherUpdateRules = [
  body('name')
    .notEmpty().withMessage('The name field is required.')
    .isString()
    .isLength({ max: 191 }),
  body('designation')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('birthday').optional({ nullable: true }),
  body('gender')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('religion')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('phone')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('address')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('sl')
    .optional({ nullable: true })
    .isInt().withMessage('The sl must be an integer.'),
  body('blood')
    .optional({ nullable: true })
    .isString(),
  body('role_id')
    .notEmpty().withMessage('The role id field is required.')
    .isMongoId().withMessage('Invalid role_id format.'),
  body('email')
    .notEmpty().withMessage('The email field is required.'),
  body('password')
    .optional({ nullable: true })
    .isLength({ min: 6 }).withMessage('The password must be at least 6 characters.'),
];

const teacherBulkDeleteRules = [
  body('teacher_ids')
    .isArray({ min: 1 }).withMessage('teacher_ids must be a non-empty array.'),
  body('teacher_ids.*')
    .isMongoId().withMessage('Each teacher_id must be a valid ID.'),
];

const teacherIdParam = validateObjectIdParam('id');

module.exports = {
  teacherCreateRules,
  teacherUpdateRules,
  teacherBulkDeleteRules,
  teacherIdParam,
  paginationRules: validatePagination,
};
