const accountManagementService = require('../services/accountManagementService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const AccountingCategory = require('../models/AccountingCategory');
const AccountingGroup = require('../models/AccountingGroup');

class AccountManagementController {
  async getLedgerAccountBalance(req, res, next) {
    try {
      const ledgerId = req.query.ledger_id || req.body.ledger_id;
      if (!ledgerId) {
        return res.status(400).json({
          success: false,
          message: 'ledger_id is required.',
        });
      }

      const balance = await accountManagementService.getLedgerAccountBalance(ledgerId);

      return res.status(200).json({
        success: true,
        message: 'Ledger Balance.',
        balance: balance,
      });
    } catch (error) {
      next(error);
    }
  }

  async chartOfAccounts(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const skip = (page - 1) * perPage;

      // Select 'id name nature type'
      const categories = await AccountingCategory.find({ instituteId, branchId })
        .select('_id name nature type')
        .sort({ _id: 1 })
        .skip(skip)
        .limit(perPage)
        .lean();

      const total = await AccountingCategory.countDocuments({ instituteId, branchId });

      const categoryIds = categories.map(c => c._id);
      const groups = await AccountingGroup.find({
        instituteId,
        branchId,
        accountingCategoryId: { $in: categoryIds }
      }).lean();

      // Map groups back to categories
      const categoryMap = categories.map(c => {
        const catGroups = groups.filter(g => g.accountingCategoryId.toString() === c._id.toString());
        return {
          ...c,
          id: c._id, // match front-end expecting id/name nature type
          accountingGroups: catGroups,
          accounting_groups: catGroups
        };
      });

      const paginated = formatPagination(categoryMap, total, page, perPage);

      return responseSuccess(res, paginated, 'Chart Of Accounts has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async accountTransaction(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const userId = req.user ? req.user._id : null;

      const transaction = await accountManagementService.createAccountTransaction(
        req.body,
        instituteId,
        branchId,
        userId
      );

      const type = req.body.type;
      const msg = type === 'payment'
        ? 'Account Payment transaction has been submitted.'
        : 'Account Receipt transaction has been submitted.';

      return responseSuccess(res, [], msg);
    } catch (error) {
      if (error.message === 'Insufficient balance !') {
        return responseError(res, [], error.message, 400);
      }
      next(error);
    }
  }

  async accountContraTransfer(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const userId = req.user ? req.user._id : null;

      await accountManagementService.createContraTransfer(
        req.body,
        instituteId,
        branchId,
        userId
      );

      return responseSuccess(res, [], 'Contra balance transfer transaction has been submitted.');
    } catch (error) {
      if (error.message === 'Insufficient balance !') {
        return responseError(res, [], error.message, 400);
      }
      if (error.message === 'Contra balance transfer within the same account is not possible.') {
        return responseError(res, [], error.message, 422);
      }
      next(error);
    }
  }

  async accountJournalTransfer(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const userId = req.user ? req.user._id : null;

      await accountManagementService.createJournalTransfer(
        req.body,
        instituteId,
        branchId,
        userId
      );

      return responseSuccess(res, [], 'Journal Payment transaction has been submitted');
    } catch (error) {
      if (error.message === 'Insufficient Balance.') {
        return responseError(res, [], error.message, 400);
      }
      if (error.message === 'Journal transaction wil be not equal with cash amount.') {
        return responseError(res, [], error.message, 422);
      }
      next(error);
    }
  }

  async accountFundTransfer(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const userId = req.user ? req.user._id : null;

      await accountManagementService.createFundTransfer(
        req.body,
        instituteId,
        branchId,
        userId
      );

      return responseSuccess(res, [], 'Fund balance transfer transaction has been successfully.');
    } catch (error) {
      if (error.message === 'Fund transfer within the same fund is not possible.') {
        return responseError(res, [], error.message, 422);
      }
      next(error);
    }
  }
}

module.exports = new AccountManagementController();
