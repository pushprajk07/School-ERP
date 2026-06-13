const AccountingGroup = require('../models/AccountingGroup');

class AccountingGroupService {
  async getAccountingGroups(instituteId, branchId, perPage = 100, page = 1) {
    const query = { instituteId, branchId };
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      AccountingGroup.find(query)
        .populate('accountingCategoryId', 'name')
        .sort({ _id: 1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      AccountingGroup.countDocuments(query)
    ]);

    // Format output to match PHP naming expectation
    const formatted = data.map(group => ({
      ...group,
      accountingCategory: group.accountingCategoryId, // mapping for backwards compatibility in controller responses
    }));

    return { data: formatted, total, page, perPage };
  }

  async findAccountingGroupById(id) {
    return AccountingGroup.findById(id).populate('accountingCategoryId', 'name').lean();
  }

  async createAccountingGroup(data, instituteId, branchId) {
    return AccountingGroup.create({
      instituteId,
      branchId,
      accountingCategoryId: data.accounting_category_id,
      name: data.name,
      code: data.code || null
    });
  }

  async updateAccountingGroup(data, id) {
    const updateData = {
      name: data.name,
      accountingCategoryId: data.accounting_category_id,
      code: data.code || null
    };
    return AccountingGroup.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteAccountingGroupById(id) {
    const result = await AccountingGroup.findByIdAndDelete(id);
    return result ? 1 : 0;
  }
}

module.exports = new AccountingGroupService();
