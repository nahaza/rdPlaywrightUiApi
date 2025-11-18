import { expect, test, BrowserContext, Page } from '@playwright/test';
import { AuthService } from 'src/api/auth-api';
import { LoginComponent } from 'src/ui/components/login-component';
import { TransactionComponent } from 'src/ui/components/transaction-component';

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
    let transactionPage: TransactionComponent;

    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();
        page = await context.newPage();
        loginPage = new LoginComponent(page);
        transactionPage = new TransactionComponent(page);

        await page.goto('/');
        await loginPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);

        await expect(loginPage.submitButton).toHaveCount(0);
        expect(await loginPage.welcomeTitle.isVisible()).toBeTruthy();
        expect(await loginPage.welcomeTitle.textContent()).toBe('Ласкаво просимо до FOP Help');
    });

    test('example transaction test', async () => {
        await transactionPage.incomes.click();
        expect(await transactionPage.addTransactionButton.isVisible()).toBeTruthy();
        await transactionPage.addTransaction('1000', 'Test income transaction', 'incomes');

        await transactionPage.expensesClickAndWaitForResponse();
        expect(await transactionPage.addTransactionButton.isVisible()).toBeTruthy();
        await transactionPage.addTransaction('500', 'Test expense transaction', 'expenses');
    });
});
