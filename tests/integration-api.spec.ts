import { test } from '../src/fixtures/fophelp.fixture';
import { UserList } from 'src/test-data/user-list';
import { apiTestData } from '../src/test-data/api-data';
import { getLastDayOfQuarter } from 'src/helpers/helpers';
import { expect } from '@playwright/test';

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

        expect(income.status()).toBe(200);

        const textIncome = await income.text!();
        const incomeId = textIncome.split('ID: ')[1];
        expect(incomeId).toBeDefined();

        const expenseData = apiTestData.generateExpenseData();
        const expense = await apiManager.expenseApi.addExpense(expenseData);

        expect(expense.status()).toBe(200);

        const textExpense = await expense.text!();
        const expenseId = textExpense.split('ID: ')[1];
        expect(expenseId).toBeDefined();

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

        const payTaxResponse = await apiManager.taxApi.payTax(
            apiTestData.generatePayTaxData(tax!.id, {
                Incomes: reportData.SumIncomes,
                Expenses: reportData.SumExpenses
            })
        );

        expect(payTaxResponse.status()).toBe(200);
        expect(await payTaxResponse.text!()).toBe(`Successfully payed tax with ID: ${tax!.id}`);

        const submitReportResponse = await apiManager.reportApi.submitReport(reportData);

        expect(submitReportResponse.status()).toBe(200);
        const submitReportText = await submitReportResponse.text!();
        const reportId = submitReportText.split('report ')[1];
        expect(reportId).toBeDefined();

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
