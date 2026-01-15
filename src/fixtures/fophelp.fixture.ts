import { test as base, request as requestApi } from '@playwright/test';
import { PageManager } from '../ui/pages/page-manager.page';
import { Helpers } from '../helpers/helpers';
import { ApiManager } from '../api/request-manager.api';
import { User } from '../models';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

interface PageFixture {
    pageManager: PageManager;
    user: string | undefined;
    helpers: Helpers;
    apiManager: ApiManager;
}

const loadUserFromFile = (userName?: string): User | undefined => {
    if (!userName) return undefined;

    const authDir = path.join(__dirname, '../../.auth');
    const stateFile = path.join(authDir, `${userName}.json`);

    if (!fs.existsSync(stateFile)) {
        throw new Error(
            `Storage state file not found at ${stateFile}. Run auth setup first with: npx playwright test --project=auth-setup`
        );
    }

    const storageState = JSON.parse(fs.readFileSync(stateFile, 'utf-8'));

    return {
        name: userName,
        state: storageState
    };
};

export const test = base.extend<PageFixture>({
    user: undefined,

    page: async ({ browser, user }, use) => {
        const userToUse = user ? loadUserFromFile(user) : undefined;

        if (userToUse) {
            if (!userToUse.state) {
                throw new Error(`User ${user} not authenticated. Run auth setup first.`);
            }

            const context = await browser.newContext({
                storageState: userToUse.state
            });
            const page = await context.newPage();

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

    request: async ({ browser, user }, use) => {
        const userToUse = user ? loadUserFromFile(user) : undefined;

        if (userToUse) {
            if (!userToUse.state) {
                throw new Error(`User ${user} not authenticated. Run auth setup first.`);
            }

            const context = await browser.newContext({
                storageState: userToUse.state
            });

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
