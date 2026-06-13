const departmentService = require('../services/departmentService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const Department = require('../models/Department');

class DepartmentController {
  /**
   * GET /departments
   * Matches PHP: APIDepartmentsController::index()
   */
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;

      // PHP controller directly queries Department::select('id','department_name','priority')
      const query = {};
      if (req.instituteId) query.instituteId = req.instituteId;
      if (req.branchId) query.branchId = req.branchId;

      const skip = (page - 1) * perPage;
      const [data, total] = await Promise.all([
        Department.find(query)
          .select('departmentName priority')
          .sort({ _id: 1 })
          .skip(skip)
          .limit(perPage)
          .lean(),
        Department.countDocuments(query),
      ]);

      const paginated = formatPagination(data, total, page, perPage);
      return responseSuccess(res, paginated, 'Departments fetch successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /departments
   * Matches PHP: APIDepartmentsController::store()
   */
  async store(req, res, next) {
    try {
      const department = await departmentService.createDepartment(
        req.body,
        req.instituteId,
        req.branchId
      );

      if (!department) {
        return responseError(res, [], 'Something went wrong. Department can not be create.');
      }

      return responseSuccess(res, [], 'Department has been create.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /departments/:id
   * Matches PHP: APIDepartmentsController::show()
   */
  async show(req, res, next) {
    try {
      const department = await departmentService.findDepartmentById(req.params.id);

      if (!department) {
        return responseError(res, [], 'Something went wrong. Department can not be found.', 404);
      }

      return responseSuccess(res, department, 'Department has been show.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /departments/:id
   * Matches PHP: APIDepartmentsController::update()
   */
  async update(req, res, next) {
    try {
      const department = await departmentService.findDepartmentById(req.params.id);
      if (!department) {
        return responseError(res, [], 'Something went wrong. Department can not be found.', 404);
      }

      await departmentService.updateDepartment(req.body, req.params.id);

      return responseSuccess(res, [], 'Department has been update.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /departments/:id
   * Matches PHP: APIDepartmentsController::destroy()
   */
  async destroy(req, res, next) {
    try {
      const result = await departmentService.deleteDepartmentById(req.params.id);
      if (!result) {
        return responseError(res, [], 'Something went wrong. Department can not be delete.');
      }

      return responseSuccess(res, [], 'Department has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new DepartmentController();
