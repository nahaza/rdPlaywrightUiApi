import { expect } from '@playwright/test';
import { test } from 'src/fixtures/fophelp.fixture';
import { ITransactionData, TransactionTypes } from 'src/models/index';
import { elementText } from 'src/test-data/element-text';

test.describe('User transactions tests', { tag: '@smoke' }, () => {
    test.use({ userToLoginEmail: process.env.USER_EMAIL });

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

    test('Add Income transaction and verify table row on Income page', async ({ pageManager, helpers }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.INCOMES } as ITransactionData);

        await pageManager.incomePage.navigateToAndWaitForResponse();
        await expect(pageManager.incomePage.transactionAddComponent.addTransactionButton).toBeVisible();
        await pageManager.incomePage.addTransaction(transactionData);

        const rowTable = pageManager.incomePage.table.getRowData(transactionData);
        await pageManager.incomePage.table.verifyRowData(rowTable!, transactionData);
    });

    test('Add Expense transaction and verify table row on Expense page', async ({ pageManager, helpers }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.EXPENSES } as ITransactionData);

        await pageManager.expensePage.navigateToAndWaitForResponse();
        await expect(pageManager.expensePage.transactionAddComponent.addTransactionButton).toBeVisible();
        await pageManager.expensePage.addTransaction(transactionData);

        const rowTable = pageManager.expensePage.table.getRowData(transactionData);
        await pageManager.expensePage.table.verifyRowData(rowTable!, transactionData);
    });
});
