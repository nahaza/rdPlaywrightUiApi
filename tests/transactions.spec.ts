import { expect } from '@playwright/test';
import { test } from '../src/fixtures/fophelp.fixture';
import { ITransactionData, TransactionTypes } from '../src/models/index';
import { elementText } from '../src/test-data/element-text';
import { UserList } from 'src/test-data/user-list';
import { apiTestData, dateHelpers } from '../src/test-data/api-data';

test.describe('Integration api test', { tag: '@api' }, () => {
    test.use({ user: UserList.user1 });

    test('Integration api test', async ({ apiManager }) => {
        const incomeData = apiTestData.generateIncomeData();
        const income = await apiManager.incomeApi.addIncome(incomeData);

        const textIncome = await income.text();
        const id = textIncome.split('ID: ')[1];

        const expenseData = apiTestData.generateExpenseData();
        const expense = await apiManager.expenseApi.addExpense(expenseData);

        const textExpense = await expense.text();
        const expenseId = textExpense.split('ID: ')[1];

        const incomeAmount = parseInt(incomeData.Income);
        const expenseAmount = parseInt(expenseData.Expense);
        const reportData = apiTestData.generateReportData({
            SumIncomes: incomeAmount,
            SumExpenses: expenseAmount,
            dtTo: incomeData.Date
        });

        const lastDayOfQuarter = dateHelpers.getLastDayOfQuarter(incomeData.Date);
        const tax = await apiManager.taxApi.getTax({ dtTo: lastDayOfQuarter });
        apiManager.taxApi.verifyTax(lastDayOfQuarter, tax!, reportData);

        await apiManager.taxApi.payTax(
            apiTestData.generatePayTaxData(tax!.id, {
                Incomes: reportData.SumIncomes,
                Expenses: reportData.SumExpenses
            })
        );

        const submitReportResponse = await apiManager.reportApi.submitReport(reportData);
        const submitReportText = await submitReportResponse.text();
        const reportId = submitReportText.split('report ')[1];

        await apiManager.reportApi.unsubmitReport({ id: reportId });
        apiManager.taxApi.unpayTax(
            apiTestData.generateUnpayTaxData(tax!.id, {
                Incomes: reportData.SumIncomes,
                Expenses: reportData.SumExpenses
            })
        );
        await apiManager.incomeApi.deleteIncome({ ID: id });
        await apiManager.expenseApi.deleteExpense({ ID: expenseId });
    });
});

test.describe('User transactions tests', { tag: '@ui' }, () => {
    test.use({ user: UserList.user1 });

    test('Elements visibility on loggedIn navigation to Expense page with no rows', async ({ pageManager }) => {
        await pageManager.expensePage.navigateToAndWaitForResponse();

        await expect(pageManager.expensePage.transactionAddComponent.addTransactionButton).toBeVisible();
        await expect(pageManager.expensePage.transactionAddComponent.addTransactionButton).toContainText(elementText.addExpenseButtonText);
        await expect(pageManager.expensePage.transactionAddComponent.addTransactionButton).toBeEnabled();

        await pageManager.expensePage.filter.validateTransactionFilterVisibility();
        await expect(pageManager.expensePage.filter.filterGroup).toBeVisible();
        await expect(pageManager.expensePage.table.emptyTable).toBeVisible();
    });

    test('Elements visibility on loggedIn navigation to Income page with no rows', async ({ pageManager }) => {
        await pageManager.incomePage.navigateToAndWaitForResponse();

        await expect(pageManager.incomePage.transactionAddComponent.addTransactionButton).toBeVisible();
        await expect(pageManager.incomePage.transactionAddComponent.addTransactionButton).toContainText(elementText.addIncomeButtonText);
        await expect(pageManager.incomePage.transactionAddComponent.addTransactionButton).toBeEnabled();
        await pageManager.incomePage.filter.validateTransactionFilterVisibility();
        await expect(pageManager.incomePage.filter.filterGroup).toBeVisible();
        await expect(pageManager.incomePage.table.emptyTable).toBeVisible();
    });

    test('Add Income transaction and verify table row on Income, Tax page', async ({ pageManager, helpers, apiManager }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.INCOMES } as ITransactionData);

        await pageManager.incomePage.navigateToAndWaitForResponse();
        await expect(pageManager.incomePage.transactionAddComponent.addTransactionButton).toBeVisible();
        await pageManager.incomePage.addTransaction(transactionData);

        const rowTable = pageManager.incomePage.table.getRowData(transactionData);
        await pageManager.incomePage.table.verifyRowData(rowTable!, transactionData);

        const rowTaxTable = pageManager.taxPage.table.getRowData({ date: 'Грудень' });
        await pageManager.taxPage.navigateToAndWaitForResponse();
        await pageManager.taxPage.table.verifyRowData(rowTaxTable!, { income: transactionData.amount, expense: 0 });

        await apiManager.incomeApi.removeAllIncomes();
    });

    test('Add Expense transaction and verify table row on Expense page', async ({ pageManager, helpers, apiManager }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.EXPENSES } as ITransactionData);

        await pageManager.expensePage.navigateToAndWaitForResponse();
        await expect(pageManager.expensePage.transactionAddComponent.addTransactionButton).toBeVisible();
        await pageManager.expensePage.addTransaction(transactionData);

        const rowTable = pageManager.expensePage.table.getRowData(transactionData);
        await pageManager.expensePage.table.verifyRowData(rowTable!, transactionData);

        await apiManager.expenseApi.removeAllExpenses();
    });
});
