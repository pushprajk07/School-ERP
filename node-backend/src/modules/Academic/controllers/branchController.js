const branchService = require('../services/branchService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');

class BranchController {
  /**
   * GET /branches
   * List paginated branches scoped by institute.
   */
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 100;
      const page = parseInt(req.query.page) || 1;

      const result = await branchService.getBranches(req.instituteId, perPage, page);
      const paginated = formatPagination(result.data, result.total, result.page, result.perPage);

      return responseSuccess(res, paginated, 'Branches fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /branches
   * Create a new branch.
   */
  async store(req, res, next) {
    try {
      const data = { ...req.body, instituteId: req.instituteId };
      const branch = await branchService.createBranch(data);

      if (!branch) {
        return responseError(res, [], 'Something went wrong. Branch cannot be created.');
      }

      return responseSuccess(res, branch, 'Branch has been created.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /branches/:id
   * Show a single branch.
   */
  async show(req, res, next) {
    try {
      const branch = await branchService.findBranchById(req.params.id);

      if (!branch) {
        return responseError(res, [], 'Something went wrong. Branch can not be found.', 404);
      }

      return responseSuccess(res, branch, 'Branch has been show.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /branches/:id
   * Update an existing branch.
   */
  async update(req, res, next) {
    try {
      const branch = await branchService.updateBranch(req.body, req.params.id);

      if (!branch) {
        return responseError(res, [], 'Something went wrong. Branch cannot be found.', 404);
      }

      return responseSuccess(res, branch, 'Branch has been updated.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /branches/:id
   * Delete a branch.
   */
  async destroy(req, res, next) {
    try {
      const result = await branchService.deleteBranchById(req.params.id);

      if (!result) {
        return responseError(res, [], 'Something went wrong. Branch can not be deleted.');
      }

      return responseSuccess(res, [], 'Branch has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new BranchController();
