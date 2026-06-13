const sectionService = require('../services/sectionService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');

class SectionController {
  /**
   * GET /sections
   * Matches PHP: APISectionController::index()
   */
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;
      const classId = req.query.class_id || null;

      const filter = {};
      if (classId) filter.classId = classId;
      if (req.instituteId) filter.instituteId = req.instituteId;
      if (req.branchId) filter.branchId = req.branchId;

      const result = await sectionService.getSections(filter, perPage, page);
      const paginated = formatPagination(result.data, result.total, result.page, result.perPage);

      return responseSuccess(res, paginated, 'Sections have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /sections
   * Matches PHP: APISectionController::store()
   */
  async store(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      // Check for duplicate section
      const exists = await sectionService.checkDuplicate(
        req.body.section_name,
        req.body.class_id,
        req.body.student_group_id || null,
        instituteId,
        branchId
      );

      if (exists) {
        return responseError(res, [], 'This section already exists in this class/group.');
      }

      const sectionData = {
        instituteId,
        branchId,
        sectionName: req.body.section_name,
        classId: req.body.class_id,
        studentGroupId: req.body.student_group_id || null,
        classTeacherId: req.body.class_teacher_id || null,
        roomNo: req.body.room_no || null,
        rank: req.body.rank || null,
        capacity: req.body.capacity || null,
        attendanceTimeConfigId: req.body.attendance_time_config_id || null,
      };

      await sectionService.createSection(sectionData);

      return responseSuccess(res, [], 'Section has been added successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /sections/:id
   * Matches PHP: APISectionController::show()
   */
  async show(req, res, next) {
    try {
      const section = await sectionService.findSectionById(req.params.id);
      if (!section) {
        return responseError(res, [], 'Something went wrong. Section can not be found.', 404);
      }

      return responseSuccess(res, section, 'Sections has been fetch.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /sections/:id
   * Matches PHP: APISectionController::update()
   */
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const section = await sectionService.findSectionById(id);
      if (!section) {
        return responseError(res, [], 'Something went wrong. Section cannot be found.', 404);
      }

      const instituteId = req.instituteId;
      const branchId = req.branchId;

      // Check for duplicate section excluding current
      const exists = await sectionService.checkDuplicate(
        req.body.section_name,
        req.body.class_id,
        req.body.student_group_id || null,
        instituteId,
        branchId,
        id
      );

      if (exists) {
        return responseError(res, [], 'Another section with this name already exists in this class/group.');
      }

      const updateData = {
        sectionName: req.body.section_name,
        classId: req.body.class_id,
        studentGroupId: req.body.student_group_id || null,
        classTeacherId: req.body.class_teacher_id || null,
        roomNo: req.body.room_no || null,
        rank: req.body.rank || null,
        capacity: req.body.capacity || null,
        attendanceTimeConfigId: req.body.attendance_time_config_id || null,
      };

      await sectionService.updateSection(updateData, id);

      return responseSuccess(res, [], 'Section has been updated successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /sections/:id
   * Matches PHP: APISectionController::destroy()
   * Business rule: Cannot delete section if students assigned.
   */
  async destroy(req, res, next) {
    try {
      const { id } = req.params;
      const section = await sectionService.findSectionById(id);
      if (!section) {
        return responseError(res, [], 'Something went wrong. Section can not be found.', 404);
      }

      const hasStudents = await sectionService.hasStudents(id);
      if (hasStudents) {
        return responseError(res, [], 'Section cannot be deleted because it has assigned students.');
      }

      await sectionService.deleteSectionById(id);

      return responseSuccess(res, [], 'Sections has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new SectionController();
