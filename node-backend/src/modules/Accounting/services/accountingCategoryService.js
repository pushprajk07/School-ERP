const AccountingCategory = require('../models/AccountingCategory');

const ACCOUNTING_TYPES = {
  asset: { name: 'Assets', nature: 'debit' },
  liability: { name: 'Liabilities', nature: 'credit' },
  income: { name: 'Income', nature: 'credit' },
  expense: { name: 'Expense', nature: 'debit' },
  revenue: { name: 'Revenue', nature: 'credit' }
};

class AccountingCategoryService {
  async getAccountingCategories(instituteId, branchId, perPage = 100, page = 1) {
    const query = { instituteId, branchId };
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      AccountingCategory.find(query).sort({ _id: 1 }).skip(skip).limit(perPage).lean(),
      AccountingCategory.countDocuments(query)
    ]);

    return { data, total, page, perPage };
  }

  async findAccountingCategoryById(id) {
    return AccountingCategory.findById(id).lean();
  }

  async createAccountingCategory(data, instituteId, branchId) {
    const typeKey = String(data.type).toLowerCase();
    const typeInfo = ACCOUNTING_TYPES[typeKey] || { nature: 'debit' };
    const nature = typeInfo.nature;

    return AccountingCategory.create({
      instituteId,
      branchId,
      name: data.name,
      code: data.code || null,
      type: data.type,
      nature
    });
  }

  async updateAccountingCategory(data, id) {
    const updateData = {
      name: data.name,
      code: data.code || null,
      type: data.type
    };

    const typeKey = String(data.type).toLowerCase();
    const typeInfo = ACCOUNTING_TYPES[typeKey];
    if (typeInfo) {
      updateData.nature = typeInfo.nature;
    }

    return AccountingCategory.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteAccountingCategoryById(id) {
    const result = await AccountingCategory.findByIdAndDelete(id);
    return result ? 1 : 0;
  }
}

module.exports = new AccountingCategoryService();
