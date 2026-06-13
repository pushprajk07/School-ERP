/**
 * Standardized API response helpers.
 * Matches the PHP Laravel responseSuccess / responseError format exactly.
 */

/**
 * Send a success response.
 * @param {import('express').Response} res
 * @param {*} data
 * @param {string} message
 * @param {number} statusCode
 */
const responseSuccess = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Send an error response.
 * @param {import('express').Response} res
 * @param {*} data
 * @param {string} message
 * @param {number} statusCode
 */
const responseError = (res, data = [], message = 'Something went wrong.', statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    message,
    data,
  });
};

/**
 * Format paginated Mongoose results to match Laravel's LengthAwarePaginator JSON structure.
 * @param {object} mongoosePaginateResult - { docs, totalDocs, limit, page, totalPages, ... }
 *   OR a manual object { data, total, page, perPage, lastPage }
 */
const formatPagination = (data, total, page, perPage) => {
  const lastPage = Math.ceil(total / perPage);
  return {
    current_page: page,
    data,
    total,
    per_page: perPage,
    last_page: lastPage,
    from: data.length > 0 ? (page - 1) * perPage + 1 : null,
    to: data.length > 0 ? (page - 1) * perPage + data.length : null,
  };
};

module.exports = {
  responseSuccess,
  responseError,
  formatPagination,
};
