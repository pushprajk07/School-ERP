const teacherService = require('../services/teacherService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');

class TeacherController {
  /**
   * GET /teachers
   * Matches PHP: APITeacherController::index()
   */
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;

      const result = await teacherService.getTeachers(req.instituteId, req.branchId, perPage, page);
      const paginated = formatPagination(result.data, result.total, result.page, result.perPage);

      return responseSuccess(res, paginated, 'Teacher have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /teachers
   * Matches PHP: APITeacherController::store()
   */
  async store(req, res, next) {
    try {
      const teacherData = {
        name: req.body.name,
        designation: req.body.designation,
        departmentId: req.body.department_id,
        birthday: req.body.birthday,
        gender: req.body.gender,
        religion: req.body.religion,
        phone: req.body.phone,
        blood: req.body.blood,
        sl: req.body.sl,
        address: req.body.address,
        joiningDate: req.body.joining_date,
        isAdministrator: req.body.is_administrator || '0',
      };

      const userData = {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        password: req.body.password,
        roleId: req.body.role_id,
        userType: req.body.user_type || 'Teacher',
        image: req.body.imagePath || null,
      };

      const teacher = await teacherService.createTeacher(
        teacherData,
        userData,
        req.instituteId,
        req.branchId
      );

      return responseSuccess(res, teacher, 'Teacher have been create successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /teachers/:id
   * Matches PHP: APITeacherController::show()
   */
  async show(req, res, next) {
    try {
      const teacher = await teacherService.findTeacherWithUser(req.params.id);

      if (!teacher) {
        return responseError(res, [], 'Teacher not found.', 404);
      }

      return responseSuccess(res, teacher, 'Teacher have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /teachers/:id
   * Matches PHP: APITeacherController::update()
   */
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const existing = await teacherService.findTeacherById(id);
      if (!existing) {
        return responseError(res, [], 'Teacher not found.', 404);
      }

      const teacherData = {
        name: req.body.name,
        designation: req.body.designation,
        departmentId: req.body.department_id,
        birthday: req.body.birthday,
        gender: req.body.gender,
        religion: req.body.religion,
        phone: req.body.phone,
        blood: req.body.blood,
        sl: req.body.sl,
        address: req.body.address,
        joiningDate: req.body.joining_date,
        isAdministrator: req.body.is_administrator || '0',
      };

      const userData = {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        password: req.body.password || null,
        roleId: req.body.role_id,
        userType: req.body.user_type || 'Teacher',
        image: req.body.imagePath || null,
      };

      const teacher = await teacherService.updateTeacher(teacherData, userData, id);

      return responseSuccess(res, teacher, 'Teacher have been update successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /teachers/:id
   * Matches PHP: APITeacherController::destroy()
   */
  async destroy(req, res, next) {
    try {
      const teacher = await teacherService.deleteTeacher(req.params.id);
      if (!teacher) {
        return responseError(res, [], 'Teacher not found.', 404);
      }

      return responseSuccess(res, [], 'Teacher has been deleted successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /teachers/:id/enable
   * Matches PHP: APITeacherController::statusEnable()
   */
  async statusEnable(req, res, next) {
    try {
      const teacher = await teacherService.setTeacherStatus(req.params.id, '1');
      if (!teacher) {
        return responseError(res, [], 'Teacher not found.', 404);
      }

      return responseSuccess(res, [], 'Teacher have been enable successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /teachers/:id/disable
   * Matches PHP: APITeacherController::statusDisable()
   */
  async statusDisable(req, res, next) {
    try {
      const teacher = await teacherService.setTeacherStatus(req.params.id, '0');
      if (!teacher) {
        return responseError(res, [], 'Teacher not found.', 404);
      }

      return responseSuccess(res, [], 'Teacher have been disable successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /teachers/bulk-delete
   * Matches PHP: APITeacherController::teacherMultipleDelete()
   */
  async bulkDelete(req, res, next) {
    try {
      const { teacher_ids } = req.body;
      const result = await teacherService.bulkDeleteTeachers(teacher_ids);

      return responseSuccess(res, result, 'Teachers have been deleted successfully.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TeacherController();
