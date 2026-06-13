const accountingGroupService = require('../services/accountingGroupService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const AccountingGroup = require('../models/AccountingGroup');

class AccountingGroupController {
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 100;
      const page = parseInt(req.query.page) || 1;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const { data, total } = await accountingGroupService.getAccountingGroups(
        instituteId,
        branchId,
        perPage,
        page
      );

      const paginated = formatPagination(data, total, page, perPage);
      return responseSuccess(res, paginated, 'Accounting Groups fetch successfully.');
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
      const existing = await AccountingGroup.findOne({ instituteId, branchId, name });
      if (existing) {
        return responseError(res, [], 'The name has already been taken.', 422);
      }

      const group = await accountingGroupService.createAccountingGroup(
        req.body,
        instituteId,
        branchId
      );

      if (!group) {
        return responseError(res, [], 'Something went wrong. Accounting Group can not be created.');
      }

      return responseSuccess(res, group, 'Accounting Group has been created.');
    } catch (error) {
      next(error);
    }
  }

  async show(req, res, next) {
    try {
      const group = await accountingGroupService.findAccountingGroupById(req.params.id);
      if (!group) {
        return responseError(res, [], 'Something went wrong. Accounting Group can not be found.', 404);
      }
      return responseSuccess(res, group, 'Accounting Group has been shown.');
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

      const group = await accountingGroupService.findAccountingGroupById(id);
      if (!group) {
        return responseError(res, [], 'Something went wrong. Accounting Group can not be found.', 404);
      }

      // Check uniqueness of name excluding current record
      const existing = await AccountingGroup.findOne({
        instituteId,
        branchId,
        name,
        _id: { $ne: id }
      });
      if (existing) {
        return responseError(res, [], 'The name has already been taken.', 422);
      }

      const updated = await accountingGroupService.updateAccountingGroup(req.body, id);
      return responseSuccess(res, updated, 'Accounting Group has been updated.');
    } catch (error) {
      next(error);
    }
  }

  async destroy(req, res, next) {
    try {
      const result = await accountingGroupService.deleteAccountingGroupById(req.params.id);
      if (!result) {
        return responseError(res, [], 'Something went wrong. Accounting Group can not be deleted.');
      }
      return responseSuccess(res, [], 'Accounting Group has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AccountingGroupController();
