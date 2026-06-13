const accountingCategoryService = require('../services/accountingCategoryService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const AccountingCategory = require('../models/AccountingCategory');

class AccountingCategoryController {
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 100;
      const page = parseInt(req.query.page) || 1;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const { data, total } = await accountingCategoryService.getAccountingCategories(
        instituteId,
        branchId,
        perPage,
        page
      );

      const paginated = formatPagination(data, total, page, perPage);
      return responseSuccess(res, paginated, 'Accounting Categories fetch successfully.');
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
      const existing = await AccountingCategory.findOne({ instituteId, branchId, name });
      if (existing) {
        return responseError(res, [], 'The name has already been taken.', 422);
      }

      const category = await accountingCategoryService.createAccountingCategory(
        req.body,
        instituteId,
        branchId
      );

      if (!category) {
        return responseError(res, [], 'Something went wrong. Accounting Category can not be created.');
      }

      return responseSuccess(res, category, 'Accounting Category has been created.');
    } catch (error) {
      next(error);
    }
  }

  async show(req, res, next) {
    try {
      const category = await accountingCategoryService.findAccountingCategoryById(req.params.id);
      if (!category) {
        return responseError(res, [], 'Something went wrong. Accounting Category can not be found.', 404);
      }
      return responseSuccess(res, category, 'Accounting Category has been shown.');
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

      const category = await accountingCategoryService.findAccountingCategoryById(id);
      if (!category) {
        return responseError(res, [], 'Something went wrong. Accounting Category can not be found.', 404);
      }

      // Check uniqueness of name excluding current record
      const existing = await AccountingCategory.findOne({
        instituteId,
        branchId,
        name,
        _id: { $ne: id }
      });
      if (existing) {
        return responseError(res, [], 'The name has already been taken.', 422);
      }

      const updated = await accountingCategoryService.updateAccountingCategory(req.body, id);
      return responseSuccess(res, updated, 'Accounting Category has been updated.');
    } catch (error) {
      next(error);
    }
  }

  async destroy(req, res, next) {
    try {
      const result = await accountingCategoryService.deleteAccountingCategoryById(req.params.id);
      if (!result) {
        return responseError(res, [], 'Something went wrong. Accounting Category can not be deleted.');
      }
      return responseSuccess(res, [], 'Accounting Category has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AccountingCategoryController();
