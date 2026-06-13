const accountingLedgerService = require('../services/accountingLedgerService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const AccountingLedger = require('../models/AccountingLedger');

class AccountingLedgerController {
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 100;
      const page = parseInt(req.query.page) || 1;
      const type = req.query.type || null; // supports payment, receipt, payment_by query params
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const { data, total } = await accountingLedgerService.getAccountingLedgers(
        { instituteId, branchId },
        perPage,
        page,
        type
      );

      const paginated = formatPagination(data, total, page, perPage);
      return responseSuccess(res, paginated, 'Accounting Ledgers fetch successfully.');
    } catch (error) {
      next(error);
    }
  }

  async store(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const { ledger_name } = req.body;

      // Check unique ledger_name per tenant
      const existing = await AccountingLedger.findOne({ instituteId, branchId, ledgerName: ledger_name });
      if (existing) {
        return responseError(res, [], 'The ledger name has already been taken.', 422);
      }

      const ledger = await accountingLedgerService.createAccountingLedger(
        req.body,
        instituteId,
        branchId
      );

      if (!ledger) {
        return responseError(res, [], 'Something went wrong. Accounting Ledger can not be created.');
      }

      return responseSuccess(res, ledger, 'Accounting Ledger has been created.');
    } catch (error) {
      next(error);
    }
  }

  async show(req, res, next) {
    try {
      const ledger = await accountingLedgerService.findAccountingLedgerById(req.params.id);
      if (!ledger) {
        return responseError(res, [], 'Something went wrong. Accounting Ledger can not be found.', 404);
      }
      return responseSuccess(res, ledger, 'Accounting Ledger has been shown.');
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const { ledger_name } = req.body;
      const { id } = req.params;

      const ledger = await accountingLedgerService.findAccountingLedgerById(id);
      if (!ledger) {
        return responseError(res, [], 'Something went wrong. Accounting Ledger can not be found.', 404);
      }

      // Check uniqueness of name excluding current record
      const existing = await AccountingLedger.findOne({
        instituteId,
        branchId,
        ledgerName: ledger_name,
        _id: { $ne: id }
      });
      if (existing) {
        return responseError(res, [], 'The ledger name has already been taken.', 422);
      }

      const updated = await accountingLedgerService.updateAccountingLedger(req.body, id);
      return responseSuccess(res, updated, 'Accounting Ledger has been updated.');
    } catch (error) {
      next(error);
    }
  }

  async destroy(req, res, next) {
    try {
      const result = await accountingLedgerService.deleteAccountingLedgerById(req.params.id);
      if (!result) {
        return responseError(res, [], 'Something went wrong. Accounting Ledger can not be deleted.');
      }
      return responseSuccess(res, [], 'Accounting Ledger has been deleted.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AccountingLedgerController();
