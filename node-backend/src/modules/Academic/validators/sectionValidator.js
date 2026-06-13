const { body } = require('express-validator');
const { validateObjectIdParam, validatePagination } = require('./commonValidators');

/**
 * Matches PHP: APISectionController inline validation
 */
const sectionCreateRules = [
  body('section_name')
    .notEmpty().withMessage('The section name field is required.')
    .isString()
    .isLength({ max: 191 }).withMessage('The section name may not be greater than 191 characters.'),
  body('class_id')
    .notEmpty().withMessage('The class id field is required.')
    .isMongoId().withMessage('Invalid class_id format.'),
  body('student_group_id')
    .optional({ nullable: true })
    .isMongoId().withMessage('Invalid student_group_id format.'),
  body('class_teacher_id')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('room_no')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('rank')
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 191 }),
  body('capacity')
    .optional({ nullable: true })
    .isInt({ min: 1 }).withMessage('The capacity must be at least 1.'),
  body('attendance_time_config_id')
    .optional({ nullable: true })
    .isMongoId().withMessage('Invalid attendance_time_config_id format.'),
];

const sectionUpdateRules = [...sectionCreateRules];
const sectionIdParam = validateObjectIdParam('id');

module.exports = {
  sectionCreateRules,
  sectionUpdateRules,
  sectionIdParam,
  paginationRules: validatePagination,
};
