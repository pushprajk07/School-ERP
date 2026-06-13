const studentCategoryService = require('../services/studentCategoryService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');

class StudentCategoryController {
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 100;
      const page = parseInt(req.query.page) || 1;

      const result = await studentCategoryService.getStudentCategories(req.instituteId, req.branchId, perPage, page);
      const paginated = formatPagination(result.data, result.total, result.page, result.perPage);

      return responseSuccess(res, paginated, 'Student Categories fetch successfully.');
    } catch (error) {
      next(error);
    }
  }

  async store(req, res, next) {
    try {
      const exists = await studentCategoryService.checkDuplicate(req.body.name, req.instituteId, req.branchId);
      if (exists) {
        return responseError(res, [], 'This Student Category already exists for your institute/branch.');
      }

      const data = { name: req.body.name, instituteId: req.instituteId, branchId: req.branchId };
      const category = await studentCategoryService.createStudentCategory(data);

      if (!category) {
        return responseError(res, [], 'Something went wrong. Student Category can not be submitted.');
      }

      return responseSuccess(res, category, 'Student Category has been submitted.');
    } catch (error) {
      next(error);
    }
  }

  async show(req, res, next) {
    try {
      const category = await studentCategoryService.findStudentCategoryById(req.params.id);
      if (!category) {
        return responseError(res, [], 'Something went wrong. Student Category can not be found.', 404);
      }

      return responseSuccess(res, category, 'Student Category has been fetch.');
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const category = await studentCategoryService.findStudentCategoryById(id);
      if (!category) {
        return responseError(res, [], 'Something went wrong. Student Category cannot be found.', 404);
      }

      const exists = await studentCategoryService.checkDuplicate(req.body.name, req.instituteId, req.branchId, id);
      if (exists) {
        return responseError(res, [], 'Another Student Category with this name already exists for your institute/branch.');
      }

      await studentCategoryService.updateStudentCategory({ name: req.body.name }, id);

      return responseSuccess(res, [], 'Student Category has been update.');
    } catch (error) {
      next(error);
    }
  }

  async destroy(req, res, next) {
    try {
      const result = await studentCategoryService.deleteStudentCategoryById(req.params.id);
      if (!result) {
        return responseError(res, [], 'Something went wrong. Student Category can not be delete.');
      }

      return responseSuccess(res, [], 'Student Category has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new StudentCategoryController();
