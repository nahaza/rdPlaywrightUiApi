import { test } from '../src/fixtures/fophelp.fixture';
import { ITransactionData, TransactionTypes } from '../src/models/index';
import { UserList } from 'src/test-data/user-list';
import { getCurrentDate, getMonthNameUkrainian, getQuarterRomanNumeral } from 'src/helpers/helpers';

test.use({ user: UserList.user1 });

test.beforeEach(async ({ apiManager }) => {
    await apiManager.reportApi.unsubmitAllReports();
    await apiManager.taxApi.unpayAllTaxes();
    await apiManager.incomeApi.removeAllIncomes();
    await apiManager.expenseApi.removeAllExpenses();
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
