import { test as base, expect } from '@playwright/test';
import { PageManager } from '../ui/pages/page-manager.page';
import { LoginComponent } from '../ui/components/header/login-component';
import { Helpers } from '../helpers/helpers';

interface PageFixture {
    pageManager: PageManager;
    userToLoginEmail: string | undefined;
    helpers: Helpers;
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
            await context.close();
        } else {
            const context = await browser.newContext();
            const page = await context.newPage();
            await use(page);
            await context.close();
        }
    },

    pageManager: async ({ page }, use) => {
        const pageManager = new PageManager(page);
        await use(pageManager);
    },

    // eslint-disable-next-line no-empty-pattern
    helpers: async ({}, use) => {
        const helpers = new Helpers();
        await use(helpers);
    }
});
