const periodService = require('../services/periodService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const Period = require('../models/Period');

class PeriodController {
  /**
   * GET /periods
   * Matches PHP: APIPeriodController::index()
   */
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;

      const query = {};
      if (req.instituteId) query.instituteId = req.instituteId;
      if (req.branchId) query.branchId = req.branchId;

      const skip = (page - 1) * perPage;
      const [data, total] = await Promise.all([
        Period.find(query)
          .select('period serialNo')
          .sort({ serialNo: 1, _id: 1 })
          .skip(skip)
          .limit(perPage)
          .lean(),
        Period.countDocuments(query),
      ]);

      // Map field names to match PHP response: serial_no
      const mappedData = data.map(item => ({
        id: item._id,
        period: item.period,
        serial_no: item.serialNo,
      }));

      const paginated = formatPagination(mappedData, total, page, perPage);
      return responseSuccess(res, paginated, 'Periods has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /periods
   * Matches PHP: APIPeriodController::store()
   */
  async store(req, res, next) {
    try {
      const period = await periodService.createPeriod(
        req.body,
        req.instituteId,
        req.branchId
      );

      if (!period) {
        return responseError(res, [], 'Something went wrong. Period can not be created.');
      }

      return responseSuccess(res, [], 'Periods has been added.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /periods/:id
   * Matches PHP: APIPeriodController::show()
   */
  async show(req, res, next) {
    try {
      const period = await periodService.findPeriodById(req.params.id);

      if (!period) {
        return responseError(res, [], 'Something went wrong. Period can not be show.', 404);
      }

      // Map to PHP fields
      const mapped = {
        id: period._id,
        period: period.period,
        serial_no: period.serialNo,
        institute_id: period.instituteId,
        branch_id: period.branchId,
      };

      return responseSuccess(res, mapped, 'Periods has been fetch.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /periods/:id
   * Matches PHP: APIPeriodController::update()
   */
  async update(req, res, next) {
    try {
      const period = await periodService.findPeriodById(req.params.id);
      if (!period) {
        return responseError(res, [], 'Something went wrong. Period can not be updated.', 404);
      }

      await periodService.updatePeriod(req.body, req.params.id);

      return responseSuccess(res, [], 'Periods has been updated.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /periods/:id
   * Matches PHP: APIPeriodController::destroy()
   */
  async destroy(req, res, next) {
    try {
      const result = await periodService.deletePeriodById(req.params.id);
      if (!result) {
        return responseError(res, [], 'Something went wrong. Period can not be deleted.', 404);
      }

      return responseSuccess(res, [], 'Periods has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PeriodController();
