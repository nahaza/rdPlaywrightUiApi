import { test as base, expect, request as requestApi } from '@playwright/test';
import { PageManager } from '../ui/pages/page-manager.page';
import { LoginComponent } from '../ui/components/header/login-component';
import { Helpers } from '../helpers/helpers';
import { ApiManager } from '../api/request-manager.api';

interface PageFixture {
    pageManager: PageManager;
    userToLoginEmail: string | undefined;
    helpers: Helpers;
    apiManager: ApiManager;
}

export const test = base.extend<PageFixture>({
    userToLoginEmail: undefined,

    page: async ({ browser, userToLoginEmail }, use) => {
        if (userToLoginEmail) {
            const context = await browser.newContext();
            const page = await context.newPage();
            const loginComponent = new LoginComponent(page);

            await page.goto('/');
            await loginComponent.login(userToLoginEmail, process.env.USER_PASSWORD!);

            await expect(loginComponent.submitButton).toHaveCount(0);
            expect(await loginComponent.welcomeTitle.isVisible()).toBeTruthy();

            await use(page);
            await page.close();
            await context.close();
        } else {
            const context = await browser.newContext();
            const page = await context.newPage();
            await use(page);
            await page.close();
            await context.close();
        }
    },

    request: async ({ browser, userToLoginEmail }, use) => {
        if (userToLoginEmail) {
            const context = await browser.newContext();
            const page = await context.newPage();
            const loginComponent = new LoginComponent(page);

            await page.goto('/expenses');
            await loginComponent.login(userToLoginEmail, process.env.USER_PASSWORD!);
            await expect(loginComponent.submitButton).toHaveCount(0);

            const cookies = await context.cookies();
            const request = await requestApi.newContext({
                extraHTTPHeaders: {
                    Cookie: cookies.map((c) => `${c.name}=${c.value}`).join('; ')
                }
            });

            await use(request);
            await request.dispose();
            await context.close();
        } else {
            const request = await requestApi.newContext();
            await use(request);
            await request.dispose();
        }
    },

    pageManager: async ({ page }, use) => {
        const pageManager = new PageManager(page);
        await use(pageManager);
    },

    apiManager: async ({ request }, use) => {
        const apiManager = new ApiManager(request);
        await use(apiManager);
    },

    // eslint-disable-next-line no-empty-pattern
    helpers: async ({}, use) => {
        const helpers = new Helpers();
        await use(helpers);
    }
});
