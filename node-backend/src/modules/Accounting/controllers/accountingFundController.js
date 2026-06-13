const accountingFundService = require('../services/accountingFundService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const AccountingFund = require('../models/AccountingFund');

class AccountingFundController {
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 100;
      const page = parseInt(req.query.page) || 1;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const { data, total } = await accountingFundService.getAccountingFunds(
        instituteId,
        branchId,
        perPage,
        page
      );

      const paginated = formatPagination(data, total, page, perPage);
      return responseSuccess(res, paginated, 'Accounting Funds fetch successfully.');
    } catch (error) {
      next(error);
    }
  }

  async store(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const { name } = req.body;

      // Check unique name per tenant
      const existing = await AccountingFund.findOne({ instituteId, branchId, name });
      if (existing) {
        return responseError(res, [], 'The name has already been taken.', 422);
      }

      const fund = await accountingFundService.createAccountingFund(
        req.body,
        instituteId,
        branchId
      );

      if (!fund) {
        return responseError(res, [], 'Something went wrong. Accounting Fund can not be created.');
      }

      return responseSuccess(res, fund, 'Accounting Fund has been created.');
    } catch (error) {
      next(error);
    }
  }

  async show(req, res, next) {
    try {
      const fund = await accountingFundService.findAccountingFundById(req.params.id);
      if (!fund) {
        return responseError(res, [], 'Something went wrong. Accounting Fund can not be found.', 404);
      }
      return responseSuccess(res, fund, 'Accounting Fund has been shown.');
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const { name } = req.body;
      const { id } = req.params;

      const fund = await accountingFundService.findAccountingFundById(id);
      if (!fund) {
        return responseError(res, [], 'Something went wrong. Accounting Fund can not be found.', 404);
      }

      // Check uniqueness of name excluding current record
      const existing = await AccountingFund.findOne({
        instituteId,
        branchId,
        name,
        _id: { $ne: id }
      });
      if (existing) {
        return responseError(res, [], 'The name has already been taken.', 422);
      }

      const updated = await accountingFundService.updateAccountingFund(req.body, id);
      return responseSuccess(res, updated, 'Accounting Fund has been updated.');
    } catch (error) {
      next(error);
    }
  }

  async destroy(req, res, next) {
    try {
      const result = await accountingFundService.deleteAccountingFundById(req.params.id);
      if (!result) {
        return responseError(res, [], 'Something went wrong. Accounting Fund can not be deleted.');
      }
      return responseSuccess(res, [], 'Accounting Fund has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AccountingFundController();
