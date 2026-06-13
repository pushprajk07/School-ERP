const mongoose = require('mongoose');
const AccountTransaction = require('../models/AccountTransaction');
const AccountTransactionDetail = require('../models/AccountTransactionDetail');
const AccountingLedger = require('../models/AccountingLedger');
const AccountingFund = require('../models/AccountingFund');

class AccountManagementService {
  async generateVoucherId() {
    let voucherId;
    let exists = true;
    while (exists) {
      voucherId = Math.floor(1000000000000000 + Math.random() * 9000000000000000).toString();
      const voucher = await AccountTransaction.findOne({ voucherId });
      if (!voucher) {
        exists = false;
      }
    }
    return voucherId;
  }

  async getLedgerAccountBalance(ledgerId) {
    const accountLedger = await AccountingLedger.findById(ledgerId).lean();
    return accountLedger ? parseFloat(accountLedger.balance || 0) : 0;
  }

  async getDefaultLedgerId(instituteId, branchId) {
    const ledger = await AccountingLedger.findOne({ instituteId, branchId, type: 'payment' });
    if (ledger) return ledger._id;
    return new mongoose.Types.ObjectId("000000000000000000000001");
  }

  /**
   * Regular Account Transaction (Payment / Receipt)
   */
  async createAccountTransaction(data, instituteId, branchId, userId) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const ledgerIds = data.ledger_ids || [];
      const amounts = data.amounts || [];
      const paymentMethodId = data.payment_method_id;
      const type = data.type; // payment or receipt

      const totalAmount = amounts.reduce((sum, amt) => sum + parseFloat(amt), 0);

      const paymentTypeLedger = await AccountingLedger.findById(paymentMethodId).session(session);
      if (!paymentTypeLedger) {
        throw new Error('Payment method ledger not found.');
      }

      if (type === 'payment' && totalAmount > paymentTypeLedger.balance) {
        throw new Error('Insufficient balance !');
      }

      const categoryId = paymentTypeLedger.accountingCategoryId;
      const voucherId = await this.generateVoucherId();

      const [accountTransaction] = await AccountTransaction.create(
        [
          {
            instituteId,
            branchId,
            voucherId,
            categoryId,
            fundId: data.fund_id,
            transactionDate: new Date(data.transaction_date),
            paymentMethodId,
            type,
            reference: data.reference || null,
            description: data.description || null,
            createdBy: userId,
          },
        ],
        { session }
      );

      for (let i = 0; i < ledgerIds.length; i++) {
        const ledgerId = ledgerIds[i];
        const amount = parseFloat(amounts[i]);

        const debit = type === 'payment' ? amount : 0;
        const credit = type === 'receipt' ? amount : 0;

        await AccountTransactionDetail.create(
          [
            {
              instituteId,
              branchId,
              accountTransactionsId: accountTransaction._id,
              ledgerId,
              fundId: data.fund_id,
              paymentMethodId,
              transactionDate: new Date(data.transaction_date),
              debit,
              credit,
            },
          ],
          { session }
        );

        if (type === 'payment') {
          // Update payment method ledger balance
          paymentTypeLedger.balance -= amount;
          await paymentTypeLedger.save({ session });

          // Update target ledger balance
          const ledgerOne = await AccountingLedger.findById(ledgerId).session(session);
          if (ledgerOne) {
            ledgerOne.balance -= amount;
            await ledgerOne.save({ session });
          }

          // Update fund balance
          const fundOne = await AccountingFund.findById(data.fund_id).session(session);
          if (fundOne) {
            fundOne.balance -= amount;
            await fundOne.save({ session });
          }
        }

        if (type === 'receipt') {
          // Update payment method ledger balance
          paymentTypeLedger.balance += amount;
          await paymentTypeLedger.save({ session });

          // Update target ledger balance
          const ledgerTwo = await AccountingLedger.findById(ledgerId).session(session);
          if (ledgerTwo) {
            ledgerTwo.balance += amount;
            await ledgerTwo.save({ session });
          }

          // Update fund balance
          const fundTwo = await AccountingFund.findById(data.fund_id).session(session);
          if (fundTwo) {
            fundTwo.balance += amount;
            await fundTwo.save({ session });
          }
        }
      }

      await session.commitTransaction();
      session.endSession();
      return accountTransaction;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  /**
   * Contra Balance Transfer (Cash / Bank)
   */
  async createContraTransfer(data, instituteId, branchId, userId) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const amount = parseFloat(data.amount);
      const paymentFrom = data.payment_method_id;
      const paymentTo = data.payment_method_to_id;

      if (paymentFrom.toString() === paymentTo.toString()) {
        throw new Error('Contra balance transfer within the same account is not possible.');
      }

      const ledgerOne = await AccountingLedger.findById(paymentFrom).session(session);
      if (!ledgerOne) {
        throw new Error('Source ledger not found.');
      }

      if (ledgerOne.balance < amount) {
        throw new Error('Insufficient balance !');
      }

      const voucherId = await this.generateVoucherId();

      const [accountTransaction] = await AccountTransaction.create(
        [
          {
            instituteId,
            branchId,
            voucherId,
            categoryId: ledgerOne.accountingCategoryId,
            fundId: new mongoose.Types.ObjectId("000000000000000000000001"), // default fund placeholder
            paymentMethodId: paymentFrom,
            paymentMethodToId: paymentTo,
            transactionDate: new Date(data.transaction_date),
            type: 'contra',
            reference: data.reference || null,
            description: data.description || null,
            createdBy: userId,
          },
        ],
        { session }
      );

      // Decrease source ledger balance
      ledgerOne.balance -= amount;
      await ledgerOne.save({ session });

      await AccountTransactionDetail.create(
        [
          {
            instituteId,
            branchId,
            accountTransactionsId: accountTransaction._id,
            ledgerId: ledgerOne._id,
            paymentMethodId: paymentFrom,
            paymentMethodToId: paymentTo,
            transactionDate: new Date(data.transaction_date),
            debit: amount,
            credit: 0,
          },
        ],
        { session }
      );

      // Increase target ledger balance
      const ledgerTwo = await AccountingLedger.findById(paymentTo).session(session);
      if (!ledgerTwo) {
        throw new Error('Destination ledger not found.');
      }
      ledgerTwo.balance += amount;
      await ledgerTwo.save({ session });

      await AccountTransactionDetail.create(
        [
          {
            instituteId,
            branchId,
            accountTransactionsId: accountTransaction._id,
            ledgerId: ledgerTwo._id,
            paymentMethodId: paymentFrom,
            paymentMethodToId: paymentTo,
            transactionDate: new Date(data.transaction_date),
            debit: 0,
            credit: amount,
          },
        ],
        { session }
      );

      await session.commitTransaction();
      session.endSession();
      return accountTransaction;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  /**
   * Journal Transfer Adjustments
   */
  async createJournalTransfer(data, instituteId, branchId, userId) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const fundId = data.fund_id;
      const cashLedgerId = data.cash_ledger_id;
      const cashDebit = parseFloat(data.cash_debit || 0);
      const cashCredit = parseFloat(data.cash_credit || 0);
      const debits = data.debits || [];
      const credits = data.credits || [];
      const ledgerIds = data.ledger_ids || [];
      const transactionDate = new Date(data.transaction_date);

      const sumOfDebits = debits.reduce((sum, amt) => sum + parseFloat(amt || 0), 0);
      const sumOfCredits = credits.reduce((sum, amt) => sum + parseFloat(amt || 0), 0);

      const fund = await AccountingFund.findById(fundId).session(session);
      if (!fund) throw new Error('Fund not found.');

      const cashLedgerAccount = await AccountingLedger.findById(cashLedgerId).session(session);
      if (!cashLedgerAccount) throw new Error('Cash ledger account not found.');

      const cashLedgerAccountBalance = cashLedgerAccount.balance;

      const isValid = (cashCredit > 0 && cashCredit === sumOfDebits) || (cashDebit > 0 && cashDebit === sumOfCredits);
      if (!isValid) {
        throw new Error('Journal transaction wil be not equal with cash amount.');
      }

      const voucherId = await this.generateVoucherId();

      const [accountTransaction] = await AccountTransaction.create(
        [
          {
            instituteId,
            branchId,
            voucherId,
            fundId,
            transactionDate,
            type: 'journal',
            reference: data.reference || null,
            description: data.description || null,
            createdBy: userId,
          },
        ],
        { session }
      );

      if (cashCredit > 0 && cashCredit === sumOfDebits) {
        if (cashLedgerAccountBalance < cashCredit || fund.balance < cashCredit) {
          throw new Error('Insufficient Balance.');
        }

        await AccountTransactionDetail.create(
          [
            {
              instituteId,
              branchId,
              fundId,
              ledgerId: cashLedgerAccount._id,
              accountTransactionsId: accountTransaction._id,
              transactionDate,
              debit: sumOfDebits,
              credit: 0,
            },
          ],
          { session }
        );

        cashLedgerAccount.balance -= sumOfDebits;
        await cashLedgerAccount.save({ session });

        fund.balance -= sumOfDebits;
        await fund.save({ session });

        for (let i = 0; i < ledgerIds.length; i++) {
          const ledgerId = ledgerIds[i];
          const debit = parseFloat(debits[i] || 0);

          const ledgerAccount = await AccountingLedger.findById(ledgerId).session(session);
          if (ledgerAccount) {
            ledgerAccount.balance += debit;
            await ledgerAccount.save({ session });
          }

          await AccountTransactionDetail.create(
            [
              {
                instituteId,
                branchId,
                fundId,
                ledgerId,
                accountTransactionsId: accountTransaction._id,
                transactionDate,
                debit: 0,
                credit: debit, // Maps debit amount to credit detail per PHP logic
              },
            ],
            { session }
          );
        }
      }

      if (cashDebit > 0 && cashDebit === sumOfCredits) {
        await AccountTransactionDetail.create(
          [
            {
              instituteId,
              branchId,
              fundId,
              ledgerId: cashLedgerAccount._id,
              accountTransactionsId: accountTransaction._id,
              transactionDate,
              debit: 0,
              credit: sumOfCredits,
            },
          ],
          { session }
        );

        cashLedgerAccount.balance += sumOfCredits;
        await cashLedgerAccount.save({ session });

        fund.balance += sumOfCredits;
        await fund.save({ session });

        for (let i = 0; i < ledgerIds.length; i++) {
          const ledgerId = ledgerIds[i];
          const credit = parseFloat(credits[i] || 0);

          const ledgerAccount = await AccountingLedger.findById(ledgerId).session(session);
          if (ledgerAccount) {
            ledgerAccount.balance -= credit;
            await ledgerAccount.save({ session });
          }

          await AccountTransactionDetail.create(
            [
              {
                instituteId,
                branchId,
                fundId,
                ledgerId,
                accountTransactionsId: accountTransaction._id,
                transactionDate,
                debit: credit, // Maps credit amount to debit detail per PHP logic
                credit: 0,
              },
            ],
            { session }
          );
        }
      }

      await session.commitTransaction();
      session.endSession();
      return accountTransaction;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  /**
   * Fund Balance Transfer (Fund -> Fund)
   */
  async createFundTransfer(data, instituteId, branchId, userId) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const amount = parseFloat(data.amount);
      const fundFromId = data.fund_id;
      const fundToId = data.fund_to_id;

      if (fundFromId.toString() === fundToId.toString()) {
        throw new Error('Fund transfer within the same fund is not possible.');
      }

      const fundOne = await AccountingFund.findById(fundFromId).session(session);
      if (!fundOne) throw new Error('Source fund not found.');

      if (fundOne.balance < amount) {
        throw new Error('Insufficient balance !');
      }

      const voucherId = await this.generateVoucherId();

      const [accountTransaction] = await AccountTransaction.create(
        [
          {
            instituteId,
            branchId,
            voucherId,
            categoryId: new mongoose.Types.ObjectId("000000000000000000000001"), // category default category placeholder
            fundId: fundFromId,
            fundToId,
            transactionDate: new Date(data.transaction_date),
            type: 'fund_transfer',
            reference: data.reference || null,
            description: data.description || null,
            createdBy: userId,
          },
        ],
        { session }
      );

      // Decrease source fund
      fundOne.balance -= amount;
      await fundOne.save({ session });

      const defaultLedgerId = await this.getDefaultLedgerId(instituteId, branchId);

      await AccountTransactionDetail.create(
        [
          {
            instituteId,
            branchId,
            accountTransactionsId: accountTransaction._id,
            ledgerId: defaultLedgerId,
            fundId: fundFromId,
            fundToId,
            transactionDate: new Date(data.transaction_date),
            debit: amount,
            credit: 0,
          },
        ],
        { session }
      );

      // Increase target fund
      const fundTwo = await AccountingFund.findById(fundToId).session(session);
      if (!fundTwo) throw new Error('Destination fund not found.');

      fundTwo.balance += amount;
      await fundTwo.save({ session });

      await AccountTransactionDetail.create(
        [
          {
            instituteId,
            branchId,
            accountTransactionsId: accountTransaction._id,
            ledgerId: defaultLedgerId,
            fundId: fundToId,
            fundToId: fundFromId,
            transactionDate: new Date(data.transaction_date),
            debit: 0,
            credit: amount,
          },
        ],
        { session }
      );

      await session.commitTransaction();
      session.endSession();
      return accountTransaction;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }
}

module.exports = new AccountManagementService();
