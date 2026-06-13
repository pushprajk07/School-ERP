const AccountingFund = require('../models/AccountingFund');

class AccountingFundService {
  async getAccountingFunds(instituteId, branchId, perPage = 100, page = 1) {
    const query = { instituteId, branchId };
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      AccountingFund.find(query).sort({ _id: 1 }).skip(skip).limit(perPage).lean(),
      AccountingFund.countDocuments(query)
    ]);

    return { data, total, page, perPage };
  }

  async findAccountingFundById(id) {
    return AccountingFund.findById(id).lean();
  }

  async createAccountingFund(data, instituteId, branchId) {
    return AccountingFund.create({
      instituteId,
      branchId,
      name: data.name,
      serial: data.serial ?? null,
      cashIn: data.cashIn ?? data.cash_in ?? 0.0,
      cashOut: data.cashOut ?? data.cash_out ?? 0.0,
      balance: data.balance ?? 0.0
    });
  }

  async updateAccountingFund(data, id) {
    const updateData = {
      name: data.name,
      serial: data.serial ?? null
    };
    if (data.cash_in !== undefined || data.cashIn !== undefined) {
      updateData.cashIn = data.cashIn ?? data.cash_in;
    }
    if (data.cash_out !== undefined || data.cashOut !== undefined) {
      updateData.cashOut = data.cashOut ?? data.cash_out;
    }
    if (data.balance !== undefined) {
      updateData.balance = data.balance;
    }

    return AccountingFund.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteAccountingFundById(id) {
    const result = await AccountingFund.findByIdAndDelete(id);
    return result ? 1 : 0;
  }
}

module.exports = new AccountingFundService();
