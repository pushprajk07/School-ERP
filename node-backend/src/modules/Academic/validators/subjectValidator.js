const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

/**
 * Matches PHP: APISubjectController inline validation
 */
const subjectCreateRules = [
  body('class_id')
    .notEmpty().withMessage('The class id field is required.')
    .isMongoId().withMessage('Invalid class_id format.'),
  body('group_id')
    .notEmpty().withMessage('The group id field is required.')
    .isMongoId().withMessage('Invalid group_id format.'),
  body('subject_name')
    .notEmpty().withMessage('The subject name field is required.')
    .isString()
    .isLength({ max: 191 }).withMessage('The subject name may not be greater than 191 characters.'),
  body('subject_code')
    .notEmpty().withMessage('The subject code field is required.')
    .isString()
    .isLength({ max: 191 }).withMessage('The subject code may not be greater than 191 characters.'),
  body('subject_short_form')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('subject_type')
    .optional({ nullable: true }),
  body('subject_type_form')
    .optional({ nullable: true }),
  body('sl_no').optional({ nullable: true }).isNumeric(),
  body('objective').optional({ nullable: true }).isNumeric(),
  body('written').optional({ nullable: true }).isNumeric(),
  body('practical').optional({ nullable: true }).isNumeric(),
  body('full_mark').optional({ nullable: true }).isNumeric(),
  body('pass_mark').optional({ nullable: true }).isNumeric(),
];

const subjectUpdateRules = [...subjectCreateRules];
const subjectIdParam = validateObjectIdParam('id');

module.exports = {
  subjectCreateRules,
  subjectUpdateRules,
  subjectIdParam,
  paginationRules: validatePagination,
};
