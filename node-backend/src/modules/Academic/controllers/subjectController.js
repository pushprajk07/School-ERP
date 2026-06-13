const subjectService = require('../services/subjectService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');

class SubjectController {
  /**
   * GET /subjects
   * Matches PHP: APISubjectController::index()
   */
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;

      const filter = {};
      if (req.instituteId) filter.instituteId = req.instituteId;
      if (req.branchId) filter.branchId = req.branchId;
      if (req.query.class_id) filter.classId = req.query.class_id;

      const result = await subjectService.getSubjects(filter, perPage, page);
      const paginated = formatPagination(result.data, result.total, result.page, result.perPage);

      return responseSuccess(res, paginated, 'Subjects have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /subjects
   * Matches PHP: APISubjectController::store()
   */
  async store(req, res, next) {
    try {
      // Check duplicate: same class+group with same subject_code OR subject_name
      const exists = await subjectService.checkDuplicate(
        req.body.class_id,
        req.body.group_id,
        req.body.subject_code,
        req.body.subject_name
      );

      if (exists) {
        return responseError(res, [], 'Subject Name or Code Already Exists For This Class & Group');
      }

      const subjectData = {
        instituteId: req.instituteId,
        branchId: req.branchId,
        classId: req.body.class_id,
        groupId: req.body.group_id,
        subjectName: req.body.subject_name,
        subjectCode: req.body.subject_code,
        subjectShortForm: req.body.subject_short_form || null,
        subjectType: req.body.subject_type || null,
        subjectTypeForm: req.body.subject_type_form || null,
        slNo: req.body.sl_no || null,
        objective: req.body.objective || null,
        written: req.body.written || null,
        practical: req.body.practical || null,
        fullMark: req.body.full_mark || null,
        passMark: req.body.pass_mark || null,
      };

      await subjectService.createSubject(subjectData);

      return responseSuccess(res, [], 'Subject has been added.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /subjects/:id
   * Matches PHP: APISubjectController::show()
   */
  async show(req, res, next) {
    try {
      const subject = await subjectService.findSubjectById(req.params.id);
      if (!subject) {
        return responseError(res, [], 'Something went wrong. subject can not be found.', 404);
      }

      return responseSuccess(res, subject, 'Subject has been fetch.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /subjects/:id
   * Matches PHP: APISubjectController::update()
   */
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const subject = await subjectService.findSubjectById(id);
      if (!subject) {
        return responseError(res, [], 'Something went wrong. subject can not be found.', 404);
      }

      const updateData = {
        classId: req.body.class_id,
        groupId: req.body.group_id,
        subjectName: req.body.subject_name,
        subjectCode: req.body.subject_code,
        subjectShortForm: req.body.subject_short_form || null,
        subjectType: req.body.subject_type || null,
        subjectTypeForm: req.body.subject_type_form || null,
        slNo: req.body.sl_no || null,
        objective: req.body.objective || null,
        written: req.body.written || null,
        practical: req.body.practical || null,
        fullMark: req.body.full_mark || null,
        passMark: req.body.pass_mark || null,
      };

      await subjectService.updateSubject(updateData, id);

      return responseSuccess(res, [], 'Subject has been updated.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /subjects/:id
   * Matches PHP: APISubjectController::destroy()
   */
  async destroy(req, res, next) {
    try {
      const subject = await subjectService.findSubjectById(req.params.id);
      if (!subject) {
        return responseError(res, [], 'Something went wrong. subject can not be found.', 404);
      }

      await subjectService.deleteSubjectById(req.params.id);

      return responseSuccess(res, [], 'Subject has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new SubjectController();
