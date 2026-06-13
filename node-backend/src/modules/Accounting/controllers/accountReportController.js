const mongoose = require('mongoose');
const AccountTransaction = require('../models/AccountTransaction');
const AccountTransactionDetail = require('../models/AccountTransactionDetail');
const { responseSuccess, responseError } = require('../dto/responseHelper');

class AccountReportController {
  async getBalanceSheet(req, res, next) {
    try {
      const startDate = req.query.from_date;
      const endDate = req.query.to_date;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!startDate || !endDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const matchStage = {
        instituteId: new mongoose.Types.ObjectId(instituteId),
        branchId: new mongoose.Types.ObjectId(branchId),
        transactionDate: {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        }
      };

      const ledgers = await AccountTransactionDetail.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$ledgerId',
            total_debit: { $sum: '$debit' },
            total_credit: { $sum: '$credit' }
          }
        },
        {
          $lookup: {
            from: 'accountingledgers',
            localField: '_id',
            foreignField: '_id',
            as: 'ledger'
          }
        },
        { $unwind: '$ledger' },
        {
          $project: {
            _id: 0,
            ledger_id: '$_id',
            ledger_name: '$ledger.ledgerName',
            total_debit: 1,
            total_credit: 1
          }
        }
      ]);

      return responseSuccess(res, ledgers, 'Balance Sheet have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getBalanceSheetDetails(req, res, next) {
    try {
      const ledgerId = req.query.ledger_id || req.body.ledger_id;
      if (!ledgerId) {
        return responseError(res, [], 'ledger_id is required.');
      }

      const details = await AccountTransactionDetail.find({ ledgerId })
        .populate('accountTransactionsId')
        .lean();

      const mapped = details.map(d => ({
        ...d,
        accountTransaction: d.accountTransactionsId
      }));

      return responseSuccess(mapped, 'Balance Sheet Details have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getTrialBalance(req, res, next) {
    try {
      const startDate = req.query.from_date;
      const endDate = req.query.to_date;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!startDate || !endDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const matchStage = {
        instituteId: new mongoose.Types.ObjectId(instituteId),
        branchId: new mongoose.Types.ObjectId(branchId),
        transactionDate: {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        }
      };

      const ledgers = await AccountTransactionDetail.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$ledgerId',
            total_debit: { $sum: '$debit' },
            total_credit: { $sum: '$credit' }
          }
        },
        {
          $lookup: {
            from: 'accountingledgers',
            localField: '_id',
            foreignField: '_id',
            as: 'ledger'
          }
        },
        { $unwind: '$ledger' },
        {
          $project: {
            _id: 0,
            ledger_id: '$_id',
            ledger_name: '$ledger.ledgerName',
            total_debit: 1,
            total_credit: 1
          }
        }
      ]);

      return responseSuccess(res, ledgers, 'Trail Balance have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getTrialBalanceDetails(req, res, next) {
    // Replicates Balance Sheet Details behavior
    return this.getBalanceSheetDetails(req, res, next);
  }

  async getCashFlowStatement(req, res, next) {
    try {
      const instituteId = req.instituteId;
      const branchId = req.branchId;
      const year = parseInt(req.query.year) || new Date().getFullYear();
      const monthFilter = req.query.month || null;

      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];

      const matchStage = {
        instituteId: new mongoose.Types.ObjectId(instituteId),
        branchId: new mongoose.Types.ObjectId(branchId),
        $expr: { $eq: [{ $year: '$transactionDate' }, year] }
      };

      if (monthFilter && months.includes(monthFilter)) {
        const monthNum = months.indexOf(monthFilter) + 1;
        matchStage.$expr = {
          $and: [
            { $eq: [{ $year: '$transactionDate' }, year] },
            { $eq: [{ $month: '$transactionDate' }, monthNum] }
          ]
        };
      }

      const dbData = await AccountTransactionDetail.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: {
              year: { $year: '$transactionDate' },
              month: { $month: '$transactionDate' }
            },
            total_debit: { $sum: '$debit' },
            total_credit: { $sum: '$credit' }
          }
        },
        {
          $project: {
            _id: 0,
            year: '$_id.year',
            monthNum: '$_id.month',
            total_debit: 1,
            total_credit: 1
          }
        }
      ]);

      const statementMap = {};
      dbData.forEach(row => {
        const name = months[row.monthNum - 1];
        statementMap[name] = row;
      });

      const targetMonths = monthFilter && months.includes(monthFilter) ? [monthFilter] : months;
      const result = targetMonths.map(m => {
        const d = statementMap[m];
        return {
          year: d ? d.year : year,
          month: m,
          total_debit: d ? d.total_debit : 0,
          total_credit: d ? d.total_credit : 0
        };
      });

      return responseSuccess(res, result, 'Cash Flow Statement has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getMonthlyFeeCollections(req, res, next) {
    try {
      const year = parseInt(req.query.year);
      if (isNaN(year)) {
        return responseError(res, [], 'Invalid year input.');
      }

      const instituteId = req.instituteId;
      const branchId = req.branchId;

      let dbData = [];
      try {
        const collectionsCol = mongoose.connection.db.collection('student_collections');
        dbData = await collectionsCol.aggregate([
          {
            $match: {
              instituteId: new mongoose.Types.ObjectId(instituteId),
              branchId: new mongoose.Types.ObjectId(branchId),
              $expr: { $eq: [{ $year: '$invoiceDate' }, year] }
            }
          },
          {
            $lookup: {
              from: 'student_collection_details',
              localField: '_id',
              foreignField: 'studentCollectionId',
              as: 'details'
            }
          },
          { $unwind: { path: '$details', preserveNullAndEmptyArrays: true } },
          {
            $group: {
              _id: { $month: '$invoiceDate' },
              collected: { $sum: '$details.totalPaid' },
              outstanding: { $sum: '$details.totalDue' }
            }
          }
        ]).toArray();
      } catch (err) {
        console.warn('student_collections collection query failed or does not exist. Returning zeros.', err.message);
      }

      const collectionMap = {};
      dbData.forEach(row => {
        collectionMap[row._id] = row;
      });

      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];

      const result = months.map((monthName, idx) => {
        const monthNum = idx + 1;
        const d = collectionMap[monthNum];
        return {
          month: monthName,
          collected: d ? d.collected : 0,
          outstanding: d ? d.outstanding : 0
        };
      });

      return responseSuccess(res, result, 'Monthly Fee Collections Report fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getCashFlowStatementMonthly(req, res, next) {
    try {
      const year = parseInt(req.query.year);
      const month = parseInt(req.query.month);
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (isNaN(year) || isNaN(month) || month < 1 || month > 12) {
        return responseError(res, [], 'Invalid year or month.');
      }

      const details = await AccountTransactionDetail.aggregate([
        {
          $match: {
            instituteId: new mongoose.Types.ObjectId(instituteId),
            branchId: new mongoose.Types.ObjectId(branchId),
            $expr: {
              $and: [
                { $eq: [{ $year: '$transactionDate' }, year] },
                { $eq: [{ $month: '$transactionDate' }, month] }
              ]
            }
          }
        },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$transactionDate' } },
            total_debit: { $sum: '$debit' },
            total_credit: { $sum: '$credit' }
          }
        },
        {
          $project: {
            _id: 0,
            date: '$_id',
            total_debit: 1,
            total_credit: 1
          }
        }
      ]);

      const dataMap = {};
      details.forEach(d => {
        dataMap[d.date] = d;
      });

      // Get all dates for the month
      const result = [];
      const numDays = new Date(year, month, 0).getDate();
      for (let day = 1; day <= numDays; day++) {
        const dateString = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayData = dataMap[dateString];
        result.push({
          date: dateString,
          total_debit: dayData ? dayData.total_debit : 0,
          total_credit: dayData ? dayData.total_credit : 0
        });
      }

      return responseSuccess(res, result, 'Cash Flow Statement has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getCashBookAccount(req, res, next) {
    try {
      const startDate = req.query.from_date;
      const endDate = req.query.to_date;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!startDate || !endDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const details = await AccountTransactionDetail.find({
        instituteId,
        branchId,
        transactionDate: { $gte: new Date(startDate), $lte: new Date(endDate) }
      })
        .populate('accountTransactionsId')
        .populate('paymentMethodId')
        .populate('ledgerId')
        .sort({ transactionDate: 1 })
        .lean();

      const results = details.map(d => ({
        id: d.accountTransactionsId ? d.accountTransactionsId._id : null,
        transaction_date: d.transactionDate,
        type: d.accountTransactionsId ? d.accountTransactionsId.type : null,
        reference: d.accountTransactionsId ? d.accountTransactionsId.reference : null,
        description: d.accountTransactionsId ? d.accountTransactionsId.description : null,
        debit: d.debit,
        credit: d.credit,
        payment_method_name: d.paymentMethodId ? d.paymentMethodId.ledgerName : null,
        ledger_name: d.ledgerId ? d.ledgerId.ledgerName : null
      }));

      return responseSuccess(res, results, 'Cash Book Entries have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getLedgerBookAccount(req, res, next) {
    try {
      const startDate = req.query.from_date;
      const endDate = req.query.to_date;
      const ledger = req.query.ledger_id;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!startDate || !endDate || !ledger) {
        return responseError(res, [], 'from_date, to_date, and ledger_id are required.');
      }

      const details = await AccountTransactionDetail.find({
        instituteId,
        branchId,
        ledgerId: ledger,
        transactionDate: { $gte: new Date(startDate), $lte: new Date(endDate) }
      })
        .populate('accountTransactionsId')
        .populate('ledgerId')
        .sort({ transactionDate: 1 })
        .lean();

      const results = details.map(d => ({
        id: d.accountTransactionsId ? d.accountTransactionsId._id : null,
        transaction_date: d.transactionDate,
        type: d.accountTransactionsId ? d.accountTransactionsId.type : null,
        reference: d.accountTransactionsId ? d.accountTransactionsId.reference : null,
        voucher_id: d.accountTransactionsId ? d.accountTransactionsId.voucherId : null,
        description: d.accountTransactionsId ? d.accountTransactionsId.description : null,
        debit: d.debit,
        credit: d.credit,
        ledger_name: d.ledgerId ? d.ledgerId.ledgerName : null
      }));

      return responseSuccess(res, results, 'Ledger Book Entries have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getCashFlowDetails(req, res, next) {
    try {
      const year = parseInt(req.query.year);
      const monthStr = req.query.month;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (isNaN(year) || !monthStr) {
        return responseError(res, [], 'year and month are required.');
      }

      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];
      const month = months.indexOf(monthStr) + 1;
      if (month === 0) {
        return responseError(res, [], 'Invalid month name.');
      }

      const transactions = await AccountTransaction.find({
        instituteId,
        branchId,
        $expr: {
          $and: [
            { $eq: [{ $year: '$transactionDate' }, year] },
            { $eq: [{ $month: '$transactionDate' }, month] }
          ]
        }
      }).select('_id').lean();

      const transactionIds = transactions.map(t => t._id);

      const details = await AccountTransactionDetail.find({
        instituteId,
        branchId,
        accountTransactionsId: { $in: transactionIds }
      })
        .populate('accountTransactionsId')
        .populate('fundId')
        .populate('fundToId')
        .populate('ledgerId')
        .populate('paymentMethodId')
        .populate('paymentMethodToId')
        .lean();

      const results = details.map(d => ({
        ...d,
        transaction: d.accountTransactionsId,
        fund: d.fundId,
        fundTo: d.fundToId,
        ledger: d.ledgerId,
        paymentMethod: d.paymentMethodId,
        paymentMethodTo: d.paymentMethodToId
      }));

      return responseSuccess(res, results, 'Account Transaction Details have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getIncomeStatement(req, res, next) {
    try {
      const fromDate = req.query.from_date || new Date().toISOString().split('T')[0];
      const toDate = req.query.to_date || new Date().toISOString().split('T')[0];
      const ledgerId = req.query.ledger_id || null;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const matchStage = {
        instituteId: new mongoose.Types.ObjectId(instituteId),
        branchId: new mongoose.Types.ObjectId(branchId),
        transactionDate: { $gte: new Date(fromDate), $lte: new Date(toDate) }
      };

      if (ledgerId) {
        matchStage.ledgerId = new mongoose.Types.ObjectId(ledgerId);
      }

      const ledgers = await AccountTransactionDetail.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$ledgerId',
            account_transactions_id: { $first: '$accountTransactionsId' },
            total_debit: { $sum: '$debit' },
            total_credit: { $sum: '$credit' }
          }
        },
        {
          $lookup: {
            from: 'accountingledgers',
            localField: '_id',
            foreignField: '_id',
            as: 'ledger'
          }
        },
        { $unwind: '$ledger' },
        {
          $project: {
            _id: 0,
            ledger_id: '$_id',
            account_transactions_id: 1,
            ledger_name: '$ledger.ledgerName',
            total_debit: 1,
            total_credit: 1
          }
        }
      ]);

      const income = ledgers.filter(l => l.total_credit > 0 && l.total_debit === 0);
      const expense = ledgers.filter(l => l.total_debit > 0 && l.total_credit === 0);

      const data = {
        ledgers,
        income,
        expense
      };

      return responseSuccess(res, data, 'Income Statement has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getIncomeStatementDetails(req, res, next) {
    try {
      const ledgerId = req.query.ledger_id;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!ledgerId) {
        return responseError(res, [], 'ledger_id is required.');
      }

      const details = await AccountTransactionDetail.find({
        ledgerId,
        instituteId,
        branchId
      })
        .populate('accountTransactionsId')
        .lean();

      const mapped = details.map(d => ({
        ...d,
        accountTransaction: d.accountTransactionsId
      }));

      return responseSuccess(res, mapped, 'Income Statement Detail have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getCashSummary(req, res, next) {
    try {
      const fromDate = req.query.from_date || new Date().toISOString().split('T')[0];
      const toDate = req.query.to_date || new Date().toISOString().split('T')[0];
      const ledgerId = req.query.ledger_id || null;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const matchStage = {
        instituteId: new mongoose.Types.ObjectId(instituteId),
        branchId: new mongoose.Types.ObjectId(branchId),
        createdAt: { $gte: new Date(fromDate), $lte: new Date(toDate) }
      };

      if (ledgerId) {
        matchStage.ledgerId = new mongoose.Types.ObjectId(ledgerId);
      }

      const ledgers = await AccountTransactionDetail.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$ledgerId',
            total_debit: { $sum: '$debit' },
            total_credit: { $sum: '$credit' }
          }
        },
        {
          $lookup: {
            from: 'accountingledgers',
            localField: '_id',
            foreignField: '_id',
            as: 'ledger'
          }
        },
        { $unwind: '$ledger' },
        {
          $project: {
            _id: 0,
            ledger_id: '$_id',
            ledger_name: '$ledger.ledgerName',
            total_debit: 1,
            total_credit: 1
          }
        }
      ]);

      const income = ledgers.filter(l => l.total_debit === 0);
      const expense = ledgers.filter(l => l.total_credit === 0);

      const data = {
        ledgers,
        income,
        expense
      };

      return responseSuccess(res, data, 'Cash Summery have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async userWise(req, res, next) {
    try {
      const fromDate = req.query.from_date;
      const toDate = req.query.to_date;
      const userId = req.user ? req.user._id : null;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!fromDate || !toDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const transactions = await AccountTransaction.find({
        instituteId,
        branchId,
        createdBy: userId,
        transactionDate: { $gte: new Date(fromDate), $lte: new Date(toDate) }
      }).sort({ _id: -1 }).lean();

      const transactionIds = transactions.map(t => t._id);

      const details = await AccountTransactionDetail.find({
        accountTransactionsId: { $in: transactionIds }
      }).populate('ledgerId').lean();

      const joined = [];
      details.forEach(d => {
        const t = transactions.find(tx => tx._id.toString() === d.accountTransactionsId.toString());
        if (t) {
          joined.push({
            ...t,
            ...d,
            id: t._id,
            ledger_name: d.ledgerId ? d.ledgerId.ledgerName : null
          });
        }
      });

      return responseSuccess(res, joined, 'User wise Transactions have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async ledgerWise(req, res, next) {
    try {
      const fromDate = req.query.from_date;
      const toDate = req.query.to_date;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!fromDate || !toDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const transactions = await AccountTransaction.find({
        instituteId,
        branchId,
        transactionDate: { $gte: new Date(fromDate), $lte: new Date(toDate) }
      }).sort({ _id: 1 }).lean();

      const transactionIds = transactions.map(t => t._id);

      const details = await AccountTransactionDetail.find({
        accountTransactionsId: { $in: transactionIds }
      }).populate('ledgerId').lean();

      const joined = [];
      details.forEach(d => {
        const t = transactions.find(tx => tx._id.toString() === d.accountTransactionsId.toString());
        if (t) {
          joined.push({
            ...t,
            ...d,
            id: t._id,
            ledger_name: d.ledgerId ? d.ledgerId.ledgerName : null
          });
        }
      });

      return responseSuccess(res, joined, 'Ledger wise Transactions have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async fundWise(req, res, next) {
    try {
      const fromDate = req.query.from_date;
      const toDate = req.query.to_date;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!fromDate || !toDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const transactions = await AccountTransaction.find({
        instituteId,
        branchId,
        transactionDate: { $gte: new Date(fromDate), $lte: new Date(toDate) }
      }).sort({ _id: 1 }).lean();

      const transactionIds = transactions.map(t => t._id);

      const details = await AccountTransactionDetail.find({
        accountTransactionsId: { $in: transactionIds }
      }).populate('fundId').lean();

      const joined = [];
      details.forEach(d => {
        const t = transactions.find(tx => tx._id.toString() === d.accountTransactionsId.toString());
        if (t) {
          joined.push({
            ...t,
            ...d,
            id: t._id,
            fund_name: d.fundId ? d.fundId.name : null
          });
        }
      });

      return responseSuccess(res, joined, 'Fund wise Transactions have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async fundSummary(req, res, next) {
    try {
      const fromDate = req.query.from_date;
      const toDate = req.query.to_date;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!fromDate || !toDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const transactions = await AccountTransaction.find({
        instituteId,
        branchId,
        transactionDate: { $gte: new Date(fromDate), $lte: new Date(toDate) }
      }).sort({ _id: 1 }).lean();

      const transactionIds = transactions.map(t => t._id);

      const details = await AccountTransactionDetail.find({
        accountTransactionsId: { $in: transactionIds }
      }).populate('fundId').lean();

      const joined = [];
      details.forEach(d => {
        const t = transactions.find(tx => tx._id.toString() === d.accountTransactionsId.toString());
        if (t) {
          joined.push({
            ...t,
            ...d,
            id: t._id,
            fund_name: d.fundId ? d.fundId.name : null
          });
        }
      });

      return responseSuccess(res, joined, 'Fund Summary Transactions have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async fundSummaryMonthly(req, res, next) {
    try {
      const year = parseInt(req.query.year);
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (isNaN(year)) {
        return responseError(res, [], 'year query parameter is required.');
      }

      const transactions = await AccountTransaction.find({
        instituteId,
        branchId,
        $expr: { $eq: [{ $year: '$transactionDate' }, year] }
      }).sort({ _id: 1 }).lean();

      const transactionIds = transactions.map(t => t._id);

      const details = await AccountTransactionDetail.find({
        accountTransactionsId: { $in: transactionIds }
      }).populate('fundId').lean();

      const joined = [];
      details.forEach(d => {
        const t = transactions.find(tx => tx._id.toString() === d.accountTransactionsId.toString());
        if (t) {
          joined.push({
            ...t,
            ...d,
            id: t._id,
            fund_name: d.fundId ? d.fundId.name : null
          });
        }
      });

      return responseSuccess(res, joined, 'Fund Monthly Transactions have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getVoucherWise(req, res, next) {
    try {
      const fromDate = req.query.from_date;
      const toDate = req.query.to_date;
      const type = req.query.type;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!fromDate || !toDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const query = {
        instituteId,
        branchId,
        transactionDate: { $gte: new Date(fromDate), $lte: new Date(toDate) }
      };

      if (type && type !== 'All') {
        query.type = type;
      }

      const transactions = await AccountTransaction.find(query).sort({ _id: -1 }).lean();
      const transactionIds = transactions.map(t => t._id);

      const details = await AccountTransactionDetail.find({
        accountTransactionsId: { $in: transactionIds }
      }).populate('ledgerId').lean();

      const joined = [];
      details.forEach(d => {
        const t = transactions.find(tx => tx._id.toString() === d.accountTransactionsId.toString());
        if (t) {
          joined.push({
            ...t,
            ...d,
            id: t._id,
            ledger_name: d.ledgerId ? d.ledgerId.ledgerName : null
          });
        }
      });

      return responseSuccess(res, joined, 'Voucher Wise Transactions have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  async journalWise(req, res, next) {
    try {
      const fromDate = req.query.from_date;
      const toDate = req.query.to_date;
      const instituteId = req.instituteId;
      const branchId = req.branchId;

      if (!fromDate || !toDate) {
        return responseError(res, [], 'from_date and to_date are required.');
      }

      const transactions = await AccountTransaction.find({
        instituteId,
        branchId,
        type: 'journal',
        transactionDate: { $gte: new Date(fromDate), $lte: new Date(toDate) }
      }).sort({ _id: 1 }).lean();

      const transactionIds = transactions.map(t => t._id);

      const details = await AccountTransactionDetail.find({
        accountTransactionsId: { $in: transactionIds }
      }).populate('ledgerId').lean();

      const joined = [];
      details.forEach(d => {
        const t = transactions.find(tx => tx._id.toString() === d.accountTransactionsId.toString());
        if (t) {
          joined.push({
            ...t,
            ...d,
            id: t._id,
            ledger_name: d.ledgerId ? d.ledgerId.ledgerName : null
          });
        }
      });

      return responseSuccess(res, joined, 'Journal Wise Transactions have been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AccountReportController();
