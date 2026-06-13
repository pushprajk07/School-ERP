const academicYearService = require('../services/academicYearService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');

class AcademicYearController {
  /**
   * GET /sessions
   * List paginated academic years with optional session/year filters.
   * Matches PHP: APIAcademicYearsController::index()
   */
  async index(req, res, next) {
    try {
      const filter = {};
      if (req.query.session) filter.session = req.query.session;
      if (req.query.year) filter.year = req.query.year;

      const perPage = parseInt(req.query.per_page) || 100;
      const page = parseInt(req.query.page) || 1;

      const result = await academicYearService.getAcademicYears(filter, perPage, page);
      const paginated = formatPagination(result.data, result.total, result.page, result.perPage);

      return responseSuccess(res, paginated, 'Academic sessions fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /sessions
   * Create a new academic year.
   * Matches PHP: APIAcademicYearsController::store()
   */
  async store(req, res, next) {
    try {
      const { session, year } = req.body;

      // Check if academic year already exists (session OR year)
      const exists = await academicYearService.checkDuplicate(session, year);
      if (exists) {
        return responseError(res, [], 'This academic year already exists.');
      }

      const academicYear = await academicYearService.createAcademicYear({ session, year });

      if (!academicYear) {
        return responseError(res, [], 'Something went wrong. Academic year cannot be created.');
      }

      return responseSuccess(res, academicYear, 'Academic year has been created.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /sessions/:id
   * Show a single academic year.
   * Matches PHP: APIAcademicYearsController::show()
   */
  async show(req, res, next) {
    try {
      const academicYear = await academicYearService.findAcademicYearById(req.params.id);

      if (!academicYear) {
        return responseError(res, [], 'Something went wrong. Academic year can not be found.', 404);
      }

      return responseSuccess(res, academicYear, 'Academic year has been show.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /sessions/:id
   * Update an existing academic year.
   * Matches PHP: APIAcademicYearsController::update()
   */
  async update(req, res, next) {
    try {
      const { session, year } = req.body;
      const { id } = req.params;

      // Check if academic year already exists excluding current record
      const exists = await academicYearService.checkDuplicate(session, year, id);
      if (exists) {
        return responseError(res, [], 'This academic year already exists.');
      }

      const academicYear = await academicYearService.updateAcademicYear({ session, year }, id);

      if (!academicYear) {
        return responseError(res, [], 'Something went wrong. Academic year cannot be found.', 404);
      }

      return responseSuccess(res, academicYear, 'Academic year has been updated.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /sessions/:id
   * Delete an academic year.
   * Matches PHP: APIAcademicYearsController::destroy()
   * Business rule: Cannot delete current active academic session.
   */
  async destroy(req, res, next) {
    try {
      const { id } = req.params;

      // TODO: Check against system option 'academic_year' setting
      // const currentSession = await getOption('academic_year');
      // if (id === currentSession) {
      //   return responseError(res, [], 'Sorry, You cannot delete current Academic Session !');
      // }

      const result = await academicYearService.deleteAcademicYearById(id);

      if (!result) {
        return responseError(res, [], 'Something went wrong. Academic year can not be delete.');
      }

      return responseSuccess(res, [], 'Academic year has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AcademicYearController();
