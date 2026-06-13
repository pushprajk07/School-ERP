const Institute = require('../models/Institute');
const Branch = require('../models/Branch');

/**
 * Multi-Tenancy tenant scoping middleware
 * Enforces X-Institute-Id and X-Branch-Id scoping.
 * Double-layer validation:
 * 1. If user is authenticated, forces scoping based on their verified JWT token.
 * 2. If endpoint is public (pre-auth), parses and validates scoping from request headers.
 */
module.exports = async (req, res, next) => {
  try {
    let instituteId = null;
    let branchId = null;

    // 1. Authenticated scoping (Highest priority / Secure)
    if (req.user) {
      instituteId = req.user.instituteId || null;
      branchId = req.user.branchId || null;
    }

    // 2. Header parsing scoping (Fallback for public endpoints like login/onboarding)
    if (!instituteId) {
      instituteId = req.headers['x-institute-id'] || null;
    }
    if (!branchId) {
      branchId = req.headers['x-branch-id'] || null;
    }

    // Check if instituteId is valid when provided
    if (instituteId) {
      // Basic MongoDB ObjectId format validation
      if (!instituteId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid X-Institute-Id format provided',
        });
      }
    }

    // Check if branchId is valid when provided
    if (branchId) {
      if (!branchId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid X-Branch-Id format provided',
        });
      }
    }

    // Attach verified scoping to the request object
    req.instituteId = instituteId;
    req.branchId = branchId;

    // Attach pre-configured scoping filter for Mongoose query objects
    req.tenantFilter = {};
    if (instituteId) {
      req.tenantFilter.instituteId = instituteId;
    }
    if (branchId) {
      req.tenantFilter.branchId = branchId;
    }

    next();
  } catch (error) {
    next(error);
  }
};
