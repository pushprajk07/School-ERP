const classService = require('../services/classService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');

class ClassController {
  /**
   * GET /class
   * Matches PHP: APIClassController::index()
   */
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;

      const result = await classService.getClasses(req.instituteId, req.branchId, perPage, page);
      const paginated = formatPagination(result.data, result.total, result.page, result.perPage);

      return responseSuccess(res, paginated, 'Classes fetch successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /class
   * Matches PHP: APIClassController::store()
   */
  async store(req, res, next) {
    try {
      const className = req.body.class_name;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      // Check if class already exists in this institute/branch
      const exists = await classService.checkDuplicate(className, instituteId, branchId);
      if (exists) {
        return responseError(res, [], 'This class already exists in your institute/branch.');
      }

      const classData = {
        className,
        instituteId,
        branchId,
        status: req.body.status || '1',
      };

      const created = await classService.createClass(classData);
      if (!created) {
        return responseError(res, [], 'Something went wrong. Class cannot be created.');
      }

      return responseSuccess(res, [], 'Class has been created successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /class/:id
   * Matches PHP: APIClassController::show()
   */
  async show(req, res, next) {
    try {
      const classItem = await classService.findClassById(req.params.id);
      if (!classItem) {
        return responseError(res, [], 'Something went wrong. Class can not be found.', 404);
      }

      return responseSuccess(res, classItem, 'Class has been submitted.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /class/:id
   * Matches PHP: APIClassController::update()
   */
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const classItem = await classService.findClassById(id);
      if (!classItem) {
        return responseError(res, [], 'Something went wrong. Class cannot be found.', 404);
      }

      const className = req.body.class_name;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      // Check if another class with the same name exists
      const exists = await classService.checkDuplicate(className, instituteId, branchId, id);
      if (exists) {
        return responseError(res, [], 'Another class with this name already exists in your institute/branch.');
      }

      await classService.updateClass({
        className,
        instituteId,
        branchId,
        status: req.body.status,
      }, id);

      return responseSuccess(res, [], 'Class has been updated successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /class/:id
   * Matches PHP: APIClassController::destroy()
   * Business rule: Cannot delete class if sections exist.
   */
  async destroy(req, res, next) {
    try {
      const { id } = req.params;

      // Check if class has sections assigned
      const section = await classService.hasSections(id);
      if (section) {
        return responseError(res, [], 'Class cannot be deleted because it has assigned sessions.');
      }

      const result = await classService.deleteClassById(id);
      if (!result) {
        return responseError(res, [], 'Something went wrong. Class can not be delete.');
      }

      return responseSuccess(res, [], 'Class has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ClassController();
