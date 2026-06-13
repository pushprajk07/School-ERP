const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');

// Controllers
const expenseController = require('../controllers/expenseController');
const accountingCategoryController = require('../controllers/accountingCategoryController');
const accountingGroupController = require('../controllers/accountingGroupController');
const accountingLedgerController = require('../controllers/accountingLedgerController');
const accountingFundController = require('../controllers/accountingFundController');
const accountManagementController = require('../controllers/accountManagementController');
const accountReportController = require('../controllers/accountReportController');

// Validators
const {
  categoryCreateRules,
  categoryUpdateRules,
  categoryIdParam,
  handleValidation: categoryHandleValidation
} = require('../validators/categoryValidator');

const {
  groupCreateRules,
  groupUpdateRules,
  groupIdParam,
  handleValidation: groupHandleValidation
} = require('../validators/groupValidator');

const {
  ledgerCreateRules,
  ledgerUpdateRules,
  ledgerIdParam,
  handleValidation: ledgerHandleValidation
} = require('../validators/ledgerValidator');

const {
  fundCreateRules,
  fundUpdateRules,
  fundIdParam,
  handleValidation: fundHandleValidation
} = require('../validators/fundValidator');

const {
  regularTransactionRules,
  contraTransferRules,
  journalTransferRules,
  fundTransferRules,
  handleValidation: transactionHandleValidation
} = require('../validators/transactionValidator');

// ----------------------------------------------------
// 1. Existing Expense routes
// ----------------------------------------------------
router.get('/expenses', protect, expenseController.getAllExpenses);
router.post('/expenses', protect, expenseController.createExpense);
router.put('/expenses/:id', protect, expenseController.updateExpense);
router.delete('/expenses/:id', protect, expenseController.deleteExpense);

// ----------------------------------------------------
// 2. Accounting Category routes
// ----------------------------------------------------
router.get('/accounting-categories', protect, accountingCategoryController.index);
router.post('/accounting-categories', protect, categoryCreateRules, categoryHandleValidation, accountingCategoryController.store);
router.get('/accounting-categories/:id', protect, categoryIdParam, categoryHandleValidation, accountingCategoryController.show);
router.put('/accounting-categories/:id', protect, categoryIdParam, categoryUpdateRules, categoryHandleValidation, accountingCategoryController.update);
router.delete('/accounting-categories/:id', protect, categoryIdParam, categoryHandleValidation, accountingCategoryController.destroy);

// ----------------------------------------------------
// 3. Accounting Group routes
// ----------------------------------------------------
router.get('/accounting-groups', protect, accountingGroupController.index);
router.post('/accounting-groups', protect, groupCreateRules, groupHandleValidation, accountingGroupController.store);
router.get('/accounting-groups/:id', protect, groupIdParam, groupHandleValidation, accountingGroupController.show);
router.put('/accounting-groups/:id', protect, groupIdParam, groupUpdateRules, groupHandleValidation, accountingGroupController.update);
router.delete('/accounting-groups/:id', protect, groupIdParam, groupHandleValidation, accountingGroupController.destroy);

// ----------------------------------------------------
// 4. Accounting Ledger routes
// ----------------------------------------------------
router.get('/accounting-ledgers', protect, accountingLedgerController.index);
router.post('/accounting-ledgers', protect, ledgerCreateRules, ledgerHandleValidation, accountingLedgerController.store);
router.get('/accounting-ledgers/:id', protect, ledgerIdParam, ledgerHandleValidation, accountingLedgerController.show);
router.put('/accounting-ledgers/:id', protect, ledgerIdParam, ledgerUpdateRules, ledgerHandleValidation, accountingLedgerController.update);
router.delete('/accounting-ledgers/:id', protect, ledgerIdParam, ledgerHandleValidation, accountingLedgerController.destroy);

// ----------------------------------------------------
// 5. Accounting Fund routes
// ----------------------------------------------------
router.get('/accounting-funds', protect, accountingFundController.index);
router.post('/accounting-funds', protect, fundCreateRules, fundHandleValidation, accountingFundController.store);
router.get('/accounting-funds/:id', protect, fundIdParam, fundHandleValidation, accountingFundController.show);
router.put('/accounting-funds/:id', protect, fundIdParam, fundUpdateRules, fundHandleValidation, accountingFundController.update);
router.delete('/accounting-funds/:id', protect, fundIdParam, fundHandleValidation, accountingFundController.destroy);

// ----------------------------------------------------
// 6. Account Management routes
// ----------------------------------------------------
router.get('/ledger-account-balance', protect, accountManagementController.getLedgerAccountBalance);
router.get('/chart-of-accounts', protect, accountManagementController.chartOfAccounts);
router.post('/account-transactions', protect, regularTransactionRules, transactionHandleValidation, accountManagementController.accountTransaction);
router.post('/account-contra-transfer', protect, contraTransferRules, transactionHandleValidation, accountManagementController.accountContraTransfer);
router.post('/account-journal-transfer', protect, journalTransferRules, transactionHandleValidation, accountManagementController.accountJournalTransfer);
router.post('/account-fund-transfer', protect, fundTransferRules, transactionHandleValidation, accountManagementController.accountFundTransfer);

// ----------------------------------------------------
// 7. Report routes
// ----------------------------------------------------
router.get('/report/user-wise', protect, accountReportController.userWise);
router.get('/report/ledger-wise', protect, accountReportController.ledgerWise);
router.get('/report/fund-wise', protect, accountReportController.fundWise);
router.get('/report/fund-summary', protect, accountReportController.fundSummary);
router.get('/report/fund-summary-monthly', protect, accountReportController.fundSummaryMonthly);
router.get('/report/balance-sheet', protect, accountReportController.getBalanceSheet);
router.get('/report/balance-sheet-details', protect, accountReportController.getBalanceSheetDetails);
router.get('/report/trial-balance', protect, accountReportController.getTrialBalance);
router.get('/report/trial-balance-details', protect, accountReportController.getTrialBalanceDetails);
router.get('/report/cash-flow-statement', protect, accountReportController.getCashFlowStatement);
router.get('/report/cash-book-account', protect, accountReportController.getCashBookAccount);
router.get('/report/voucher-wise', protect, accountReportController.getVoucherWise);
router.get('/report/journal-wise', protect, accountReportController.journalWise);
router.get('/report/cash-flow-statement-monthly', protect, accountReportController.getCashFlowStatementMonthly);
router.get('/report/get-monthly-fee-collections', protect, accountReportController.getMonthlyFeeCollections);
router.get('/report/ledger-book-account', protect, accountReportController.getLedgerBookAccount);
router.get('/report/cash-flow-details', protect, accountReportController.getCashFlowDetails);
router.get('/report/income-statement', protect, accountReportController.getIncomeStatement);
router.get('/report/income-statement-details', protect, accountReportController.getIncomeStatementDetails);
router.get('/report/cash-summary', protect, accountReportController.getCashSummary);

module.exports = router;
