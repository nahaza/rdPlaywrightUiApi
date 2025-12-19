import { expect } from '@playwright/test';
import { test } from '../src/fixtures/fophelp.fixture';
import { ITransactionData, TransactionTypes } from '../src/models/index';
import { elementText } from '../src/test-data/element-text';
import { loadUsersData } from '../src/helpers/load-users.helper';

test.describe('User transactions tests', { tag: '@smoke' }, () => {
    const users = loadUsersData();
    test.use({ user: users.user1 });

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

    test('Add Income transaction and verify table row on Income page', async ({ pageManager, helpers, apiManager }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.INCOMES } as ITransactionData);

        await pageManager.incomePage.navigateToAndWaitForResponse();
        await expect(pageManager.incomePage.transactionAddComponent.addTransactionButton).toBeVisible();
        await pageManager.incomePage.addTransaction(transactionData);

        const rowTable = pageManager.incomePage.table.getRowData(transactionData);
        await pageManager.incomePage.table.verifyRowData(rowTable!, transactionData);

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

    test('api', async ({ apiManager }) => {
        const income = await apiManager.incomeApi.addIncome({
            Cash: false,
            Comment: 'test1',
            Date: '2025-12-01',
            Income: '121',
            Currency: 'UAH'
        });

        const textIncome = await income.text();
        console.log('Income added with id:', textIncome);
        console.log('Income added with id (json):', await income);

        const id = textIncome.split('ID: ')[1];
        console.log('Extracted ID:', id);

        const expense = await apiManager.expenseApi.addExpense({
            Cash: false,
            Comment: 'test2',
            Date: '2025-12-01',
            Expense: '122',
            Currency: 'UAH'
        });

        const textExpense = await expense.text();
        console.log('Expense added with id:', textExpense);
        console.log('Expense added with id (json):', await expense);

        const expenseId = textExpense.split('ID: ')[1];
        console.log('Extracted Expense ID:', expenseId);

        const taxes = await apiManager.taxApi.getTaxes();
        console.log('Taxes fetched:', await taxes);

        const tax = await apiManager.taxApi.getTax({ dtTo: '2025-12-31' });
        console.log('Tax fetched for dtTo 2025-12-31:', await tax);
        expect(tax.id).toBeDefined();
        expect(tax.sumIncomes).toEqual(121);
        expect(tax.sumExpenses).toEqual(122);
        expect(tax.amountEP).toEqual(302.8);
        expect(tax.amountPDV).toEqual(0);
        expect(tax.amountESV).toEqual(1760);
        expect(tax.dtTo.includes('2025-12-31')).toBe(true);
        expect(tax.taxPayed).toBe(false);
        expect(tax.amountMilitaryTax).toEqual(800);

        const payTaxResponse = await apiManager.taxApi.payTax({
            Comment: 'Paying tax via API',
            Date: '2025-12-31',
            Expenses: 122,
            FlatTax: 0,
            ID: tax.id,
            Incomes: 121,
            Payed: true,
            SSP: 1760,
            VAT: 0
        });
        const payTaxText = await payTaxResponse.text();
        console.log('Pay tax response text:', payTaxText);
        console.log('Pay tax response status:', payTaxResponse.status());

        const removedTaxResponse = await apiManager.taxApi.unpayTax({
            Comment: 'Paying tax via API',
            Date: '2025-12-31',
            Expenses: 122,
            FlatTax: 0,
            ID: tax.id,
            Incomes: 121,
            Payed: true,
            SSP: 1760,
            VAT: 0
        });
        const removeTaxText = await removedTaxResponse.text();
        console.log('Remove tax response text:', removeTaxText);
        console.log('Remove tax response status:', removedTaxResponse.status());

        const submitReportResponse = await apiManager.reportApi.submitReport({
            AmountEP: 302.8,
            AmountESV: 1760,
            AmountMilitaryTax: 800,
            AmountPDV: 0,
            SumExpenses: 122,
            SumFlatTax: '302.80',
            SumIncomes: 121,
            SumTaxes: 0,
            TargetDate: '2026-02-14',
            dtFrom: '2025-10-01',
            dtTo: '2025-12-31',
            sExpenses: ''
        });
        const submitReportText = await submitReportResponse.text();
        console.log('Submit report response text:', submitReportText);
        console.log('Submit report response status:', submitReportResponse.status());

        const reportId = submitReportText.split('report ')[1];
        console.log('Extracted Report ID:', reportId);

        const unsubmitReportResponse = await apiManager.reportApi.unsubmitReport({ id: reportId });
        const unsubmitReportText = await unsubmitReportResponse.text();
        console.log('Unsubmit report response text:', unsubmitReportText);
        console.log('Unsubmit report response status:', unsubmitReportResponse.status());

        const deleteIncomeResponse = await apiManager.incomeApi.deleteIncome({
            ID: id
        });
        const deleteText = await deleteIncomeResponse.text();
        console.log('Delete response text:', deleteText);
        console.log('Delete response status:', deleteIncomeResponse.status());

        const deleteExpenseResponse = await apiManager.expenseApi.deleteExpense({
            ID: expenseId
        });
        const deleteExpenseText = await deleteExpenseResponse.text();
        console.log('Delete expense response text:', deleteExpenseText);
        console.log('Delete expense response status:', deleteExpenseResponse.status());
    });
});
