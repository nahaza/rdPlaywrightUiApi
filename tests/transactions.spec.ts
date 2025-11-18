import { expect, test, BrowserContext, Page } from '@playwright/test';
import { AuthService } from 'src/api/auth-api';
import { LoginComponent } from 'src/ui/components/login-component';
import { TransactionAddComponent } from 'src/ui/components/transaction-add-component';
import { NavigationComponent } from 'src/ui/components/navigation-component';
import { TransactionFilterComponent } from 'src/ui/components/transaction-filter-component';
import { TransactionTableComponent } from 'src/ui/components/transaction-table-component';

test.skip('api login', async ({ request }) => {
    const api = new AuthService(request);

    const loginResponse = await api.login({
        username: process.env.USER_EMAIL!,
        password: process.env.USER_PASSWORD!
    });

    console.log('Login Response:', loginResponse);
});

test.skip('ui login', async ({ page }) => {
    const loginPage = new LoginComponent(page);
    await page.goto('/');
    await loginPage.signIn.click();
    await loginPage.email.fill(process.env.USER_EMAIL!);
    await loginPage.password.fill(process.env.USER_PASSWORD!);
    await loginPage.submitAndWaitForResponse();

    expect(await loginPage.userInfo.isVisible()).toBeTruthy();
});

test.describe('Transactions tests', () => {
    let context: BrowserContext;
    let page: Page;
    let loginPage: LoginComponent;
    let transactionPage: TransactionAddComponent;
    let navigationComponent: NavigationComponent;
    let transactionFilterComponent: TransactionFilterComponent;
    let transactionTableComponent: TransactionTableComponent;

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext();
        page = await context.newPage();
        loginPage = new LoginComponent(page);
        transactionPage = new TransactionAddComponent(page);
        navigationComponent = new NavigationComponent(page);
        transactionFilterComponent = new TransactionFilterComponent(page);
        transactionTableComponent = new TransactionTableComponent(page);

        await page.goto('/');
        await loginPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);

        await expect(loginPage.submitButton).toHaveCount(0);
        expect(await loginPage.welcomeTitle.isVisible()).toBeTruthy();
        expect(await loginPage.welcomeTitle.textContent()).toBe('Ласкаво просимо до FOP Help');
    });

    test.skip('Transaction test', async () => {
        await navigationComponent.incomes.click();
        expect(await transactionPage.addTransactionButton.isVisible()).toBeTruthy();
        await transactionPage.addTransaction('1000', 'Test income transaction', 'incomes');

        await navigationComponent.expensesClickAndWaitForResponse();
        expect(await transactionPage.addTransactionButton.isVisible()).toBeTruthy();
        await transactionPage.addTransaction('500', 'Test expense transaction', 'expenses');
    });

    test('Navigate to expenses', async () => {
        await navigationComponent.expensesClickAndWaitForResponse();
        expect(page.url()).toContain('/expenses');

        expect(await transactionPage.addTransactionButton.isVisible()).toBeTruthy();
        expect(await transactionPage.addTransactionButton.textContent()).toBe('+Додати витрату');
        expect(await transactionPage.addTransactionButton.isEnabled()).toBeTruthy();

        expect(await transactionFilterComponent.filterContainer.isVisible()).toBeTruthy();
        expect(await transactionFilterComponent.resultsCount.isVisible()).toBeTruthy();
        expect(await transactionFilterComponent.summaryLabel.isVisible()).toBeTruthy();
        expect(await transactionFilterComponent.summaryAmount.isVisible()).toBeTruthy();
        expect(await transactionFilterComponent.filterYear.isVisible()).toBeTruthy();
        expect(await transactionFilterComponent.filterMonth.isVisible()).toBeTruthy();
        expect(await transactionFilterComponent.filterGroup.isVisible()).toBeTruthy();

        expect(await transactionTableComponent.emptyTable.isVisible()).toBeTruthy();
    });

    test('Navigate to taxes', async () => {
        await navigationComponent.taxesClickAndWaitForResponse();
        expect(page.url()).toContain('/taxes');
        await transactionFilterComponent.legendTable.hover();

        await transactionFilterComponent.validateTransactionFilterVisibility();
        expect(await transactionFilterComponent.legendTable.isVisible()).toBeTruthy();
        expect(await transactionTableComponent.emptyTable.isVisible()).toBeTruthy();
    });

    test('Navigate to reports', async () => {
        await navigationComponent.reportsClickAndWaitForResponse();
        expect(page.url()).toContain('/reports');
        await transactionFilterComponent.legendTable.hover();

        await transactionFilterComponent.validateTransactionFilterVisibility();
        expect(await transactionFilterComponent.legendTable.isVisible()).toBeTruthy();
        expect(await transactionTableComponent.emptyTable.isVisible()).toBeTruthy();
    });

    test('Navigate to incomes', async () => {
        await navigationComponent.incomesClickAndWaitForResponse();
        expect(page.url()).toContain('/incomes');

        expect(await transactionPage.addTransactionButton.isVisible()).toBeTruthy();
        expect(await transactionPage.addTransactionButton.textContent()).toBe('+Додати прибуток');
        expect(await transactionPage.addTransactionButton.isEnabled()).toBeTruthy();

        await transactionFilterComponent.validateTransactionFilterVisibility();
        expect(await transactionFilterComponent.filterGroup.isVisible()).toBeTruthy();
        expect(await transactionTableComponent.emptyTable.isVisible()).toBeTruthy();
    });
});
