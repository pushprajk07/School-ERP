const { validationResult } = require('express-validator');

/**
 * Middleware to handle express-validator results.
 * Returns 422 with first error message if validation fails (matching Laravel behavior).
 */
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const firstError = errors.array()[0];
    return res.status(422).json({
      success: false,
      message: firstError.msg,
      data: [],
      errors: errors.array(),
    });
  }
  next();
};

module.exports = { handleValidation };
