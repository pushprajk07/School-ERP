const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

/**
 * Matches PHP: StudentCreateRequest
 */
const studentCreateRules = [
  body('first_name')
    .notEmpty().withMessage('The first name field is required.')
    .isString()
    .isLength({ max: 50 }).withMessage('The first name may not be greater than 50 characters.'),
  body('last_name')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('father_name')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('mother_name')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('class_id')
    .notEmpty().withMessage('The class id field is required.')
    .isMongoId().withMessage('Invalid class_id format.'),
  body('section_id')
    .notEmpty().withMessage('The section id field is required.')
    .isMongoId().withMessage('Invalid section_id format.'),
  body('group')
    .optional({ nullable: true })
    .isMongoId().withMessage('Invalid group format.'),
  body('registration_no')
    .optional({ nullable: true })
    .isString(),
  body('roll')
    .notEmpty().withMessage('The roll field is required.'),
  body('blood_group')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 4 }),
  body('religion')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 20 }),
  body('gender')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 10 }),
  body('address')
    .optional({ nullable: true })
    .isString(),
  body('email')
    .notEmpty().withMessage('The email field is required.')
    .isEmail().withMessage('The email must be a valid email address.'),
  body('phone')
    .notEmpty().withMessage('The phone field is required.'),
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
  body('birthday')
    .optional({ nullable: true })
    .isISO8601().withMessage('Birthday must be a valid date.'),
  body('state')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('country')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 100 }),
  body('activities')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('remarks')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('information_sent_to_name')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 30 }),
  body('information_sent_to_email')
    .optional({ nullable: true })
    .isEmail()
    .isLength({ max: 100 }),
  body('information_sent_to_phone')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 30 }),
  body('information_sent_to_relation')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 30 }),
  body('information_sent_to_address')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 100 }),
  body('qr_code')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 8 }),
];

/**
 * Matches PHP: StudentUpdateRequest (same as create minus required password)
 */
const studentUpdateRules = [
  body('first_name')
    .notEmpty().withMessage('The first name field is required.')
    .isString()
    .isLength({ max: 50 }),
  body('last_name')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 50 }),
  body('email')
    .notEmpty().withMessage('The email field is required.')
    .isEmail().withMessage('The email must be a valid email address.'),
  body('phone')
    .notEmpty().withMessage('The phone field is required.'),
  body('password')
    .optional({ nullable: true })
    .isLength({ min: 6 }).withMessage('The password must be at least 6 characters.'),
];

const studentIdParam = validateObjectIdParam('id');

module.exports = {
  studentCreateRules,
  studentUpdateRules,
  studentIdParam,
  paginationRules: validatePagination,
};
