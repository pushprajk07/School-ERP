const AccountingLedger = require('../models/AccountingLedger');
const AccountingCategory = require('../models/AccountingCategory');

class AccountingLedgerService {
  async getAccountingLedgers(filter = {}, perPage = 100, page = 1, type = null) {
    const query = {
      instituteId: filter.instituteId,
      branchId: filter.branchId
    };

    if (type) {
      let excludedCodes = [];
      if (type === 'payment') {
        excludedCodes = ['1', '2', '3', '4', '5', '6'];
      } else if (type === 'receipt') {
        excludedCodes = ['1', '7'];
      } else if (type === 'payment_by') {
        excludedCodes = ['2', '3', '4', '5', '6', '7'];
      }

      if (excludedCodes.length > 0) {
        // Find categories with these codes to exclude their ObjectIds
        const excludedCategories = await AccountingCategory.find({
          instituteId: filter.instituteId,
          branchId: filter.branchId,
          code: { $in: excludedCodes }
        }).select('_id').lean();
        
        const excludedIds = excludedCategories.map(cat => cat._id);
        query.accountingCategoryId = { $not: { $in: excludedIds } };
      }
    }

    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      AccountingLedger.find(query)
        .populate('accountingCategoryId', 'name type nature code')
        .populate('accountingGroupId', 'name code')
        .sort({ _id: 1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      AccountingLedger.countDocuments(query)
    ]);

    // Format output to match PHP expectation
    const formatted = data.map(ledger => ({
      ...ledger,
      accountingCategory: ledger.accountingCategoryId,
      accountingGroup: ledger.accountingGroupId
    }));

    return { data: formatted, total, page, perPage };
  }

  async findAccountingLedgerById(id) {
    return AccountingLedger.findById(id)
      .populate('accountingCategoryId', 'name type nature code')
      .populate('accountingGroupId', 'name code')
      .lean();
  }

  async createAccountingLedger(data, instituteId, branchId) {
    return AccountingLedger.create({
      instituteId,
      branchId,
      ledgerName: data.ledger_name,
      accountingCategoryId: data.accounting_category_id,
      accountingGroupId: data.accounting_group_id,
      balance: data.balance ?? 0.0,
      type: data.type || 'default'
    });
  }

  async updateAccountingLedger(data, id) {
    const updateData = {
      ledgerName: data.ledger_name,
      accountingCategoryId: data.accounting_category_id,
      accountingGroupId: data.accounting_group_id,
    };
    if (data.balance !== undefined) updateData.balance = data.balance;
    if (data.type !== undefined) updateData.type = data.type;

    return AccountingLedger.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteAccountingLedgerById(id) {
    const result = await AccountingLedger.findByIdAndDelete(id);
    return result ? 1 : 0;
  }
}

module.exports = new AccountingLedgerService();
