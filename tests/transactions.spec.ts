import { test } from '../src/fixtures/fophelp.fixture';
import { ITransactionData, TransactionTypes } from '../src/models/index';
import { UserList } from 'src/test-data/user-list';
import { apiTestData } from '../src/test-data/api-data';
import { getCurrentDate, getLastDayOfQuarter, getMonthNameUkrainian, getQuarterRomanNumeral } from 'src/helpers/helpers';

test.use({ user: UserList.user1 });

test.beforeEach(async ({ apiManager }) => {
    await apiManager.reportApi.unsubmitAllReports();
    await apiManager.taxApi.unpayAllTaxes();
    await apiManager.incomeApi.removeAllIncomes();
    await apiManager.expenseApi.removeAllExpenses();
});

test.describe('Integration api test', { tag: '@api' }, () => {
    test('Integration api test', async ({ apiManager }) => {
        const incomeData = apiTestData.generateIncomeData();
        const income = await apiManager.incomeApi.addIncome(incomeData);

        const textIncome = await income.text!();
        const incomeId = textIncome.split('ID: ')[1];

        const expenseData = apiTestData.generateExpenseData();
        const expense = await apiManager.expenseApi.addExpense(expenseData);

        const textExpense = await expense.text!();
        const expenseId = textExpense.split('ID: ')[1];

        const incomeAmount = parseInt(incomeData.Income);
        const expenseAmount = parseInt(expenseData.Expense);
        const reportData = apiTestData.generateReportData({
            SumIncomes: incomeAmount,
            SumExpenses: expenseAmount,
            dtTo: incomeData.Date
        });

        const lastDayOfQuarter = getLastDayOfQuarter(incomeData.Date);
        const tax = await apiManager.taxApi.getTax({ dtTo: lastDayOfQuarter });
        apiManager.taxApi.verifyTax(lastDayOfQuarter, tax!, reportData);

        await apiManager.taxApi.payTax(
            apiTestData.generatePayTaxData(tax!.id, {
                Incomes: reportData.SumIncomes,
                Expenses: reportData.SumExpenses
            })
        );

        const submitReportResponse = await apiManager.reportApi.submitReport(reportData);
        const submitReportText = await submitReportResponse.text!();
        const reportId = submitReportText.split('report ')[1];

        await apiManager.reportApi.unsubmitReport({ id: reportId });
        apiManager.taxApi.unpayTax(
            apiTestData.generateUnpayTaxData(tax!.id, {
                Incomes: reportData.SumIncomes,
                Expenses: reportData.SumExpenses
            })
        );
        await apiManager.incomeApi.deleteIncome({ ID: incomeId });
        await apiManager.expenseApi.deleteExpense({ ID: expenseId });
    });
});

test.describe('User transactions tests', { tag: '@ui' }, () => {
    test('Add Income transaction, pay Tax and verify table row on Income, Tax, Report page', async ({ pageManager, helpers }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.INCOMES } as ITransactionData);
        const currentDate = getCurrentDate();
        const month = getMonthNameUkrainian(currentDate);
        const quarter = getQuarterRomanNumeral(currentDate);

        await pageManager.incomePage.navigateToAndWaitForResponse();
        await pageManager.incomePage.addTransaction(transactionData);

        const rowIncomeTable = pageManager.incomePage.table.getRowData(transactionData);
        await pageManager.incomePage.table.verifyRowData(rowIncomeTable!, transactionData);

        const rowTaxTable = pageManager.taxPage.table.getRowData({ date: month });
        await pageManager.taxPage.navigateToAndWaitForResponse();
        await pageManager.taxPage.table.verifyRowData(rowTaxTable!, { income: transactionData.amount, expense: 0 });
        await pageManager.taxPage.table.payTaxes(rowTaxTable!);

        const rowReportTable = pageManager.reportPage.table.getRowData({ date: quarter });
        await pageManager.reportPage.navigateToAndWaitForResponse();
        await pageManager.reportPage.table.verifyRowData(rowReportTable!, { income: transactionData.amount, expense: 0 });
    });

    test('Add Expense transaction, pay Tax and verify table row on Expense, Tax, Report page', async ({ pageManager, helpers }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.EXPENSES } as ITransactionData);
        const currentDate = getCurrentDate();
        const month = getMonthNameUkrainian(currentDate);
        const quarter = getQuarterRomanNumeral(currentDate);

        await pageManager.expensePage.navigateToAndWaitForResponse();
        await pageManager.expensePage.addTransaction(transactionData);

        const rowExpenseTable = pageManager.expensePage.table.getRowData(transactionData);
        await pageManager.expensePage.table.verifyRowData(rowExpenseTable!, transactionData);

        const rowTaxTable = pageManager.taxPage.table.getRowData({ date: month });
        await pageManager.taxPage.navigateToAndWaitForResponse();
        await pageManager.taxPage.table.verifyRowData(rowTaxTable!, { income: 0, expense: transactionData.amount });
        await pageManager.taxPage.table.payTaxes(rowTaxTable!);

        const rowReportTable = pageManager.reportPage.table.getRowData({ date: quarter });
        await pageManager.reportPage.navigateToAndWaitForResponse();
        await pageManager.reportPage.table.verifyRowData(rowReportTable!, { income: 0, expense: transactionData.amount });
    });

    test('Add Income and Expense transactions, pay Tax and verify table row on Income, Expense, Tax, Report page', async ({
        pageManager,
        helpers
    }) => {
        const incomeData = helpers.generateRandomTransaction({ type: TransactionTypes.INCOMES } as ITransactionData);
        const expenseData = helpers.generateRandomTransaction({ type: TransactionTypes.EXPENSES } as ITransactionData);

        const currentDate = getCurrentDate();
        const month = getMonthNameUkrainian(currentDate);
        const quarter = getQuarterRomanNumeral(currentDate);

        await pageManager.incomePage.navigateToAndWaitForResponse();
        await pageManager.incomePage.addTransaction(incomeData);

        const rowIncomeTable = pageManager.incomePage.table.getRowData(incomeData);
        await pageManager.incomePage.table.verifyRowData(rowIncomeTable!, incomeData);

        await pageManager.expensePage.navigateToAndWaitForResponse();
        await pageManager.expensePage.addTransaction(expenseData);

        const rowExpenseTable = pageManager.expensePage.table.getRowData(expenseData);
        await pageManager.expensePage.table.verifyRowData(rowExpenseTable!, expenseData);

        const rowTaxTable = pageManager.taxPage.table.getRowData({ date: month });
        await pageManager.taxPage.navigateToAndWaitForResponse();
        await pageManager.taxPage.table.verifyRowData(rowTaxTable!, { income: incomeData.amount, expense: expenseData.amount });
        await pageManager.taxPage.table.payTaxes(rowTaxTable!);

        const rowReportTable = pageManager.reportPage.table.getRowData({ date: quarter });
        await pageManager.reportPage.navigateToAndWaitForResponse();
        await pageManager.reportPage.table.verifyRowData(rowReportTable!, { income: incomeData.amount, expense: expenseData.amount });
    });

    test('Add and delete Income transaction and verify empty table on all pages', async ({ pageManager, helpers }) => {
        const type = TransactionTypes.INCOMES;
        const incomeData = helpers.generateRandomTransaction({ type: type } as ITransactionData);

        await pageManager.incomePage.navigateToAndWaitForResponse();
        await pageManager.incomePage.addTransaction(incomeData);

        const rowIncomeTable = pageManager.incomePage.table.getRowData(incomeData);
        await pageManager.incomePage.table.verifyRowData(rowIncomeTable!, incomeData);
        await pageManager.incomePage.table.deleteTransactionAndWaitForResponse(rowIncomeTable!, type);
        await pageManager.incomePage.table.verifyEmptyTable();

        await pageManager.expensePage.navigateToAndWaitForResponse();
        await pageManager.expensePage.table.verifyEmptyTable();

        await pageManager.taxPage.navigateToAndWaitForResponse();
        await pageManager.taxPage.table.verifyEmptyTable();

        await pageManager.reportPage.navigateToAndWaitForResponse();
        await pageManager.reportPage.table.verifyEmptyTable();
    });

    test('Add and delete Expense transaction and verify empty table on all pages', async ({ pageManager, helpers }) => {
        const type = TransactionTypes.EXPENSES;
        const expenseData = helpers.generateRandomTransaction({ type: type } as ITransactionData);

        await pageManager.expensePage.navigateToAndWaitForResponse();
        await pageManager.expensePage.addTransaction(expenseData);

        const rowExpenseTable = pageManager.expensePage.table.getRowData(expenseData);
        await pageManager.expensePage.table.verifyRowData(rowExpenseTable!, expenseData);
        await pageManager.expensePage.table.deleteTransactionAndWaitForResponse(rowExpenseTable!, type);
        await pageManager.expensePage.table.verifyEmptyTable();

        await pageManager.incomePage.navigateToAndWaitForResponse();
        await pageManager.incomePage.table.verifyEmptyTable();

        await pageManager.taxPage.navigateToAndWaitForResponse();
        await pageManager.taxPage.table.verifyEmptyTable();

        await pageManager.reportPage.navigateToAndWaitForResponse();
        await pageManager.reportPage.table.verifyEmptyTable();
    });
});
