import { test as base, request as requestApi } from '@playwright/test';
import { PageManager } from '../ui/pages/page-manager.page';
import { Helpers } from '../helpers/helpers';
import { ApiManager } from '../api/request-manager.api';
import { User } from '../models';
import dotenv from 'dotenv';
import path from 'path';
import * as fs from 'fs';

dotenv.config();

interface PageFixture {
    pageManager: PageManager;
    user: User | undefined;
    helpers: Helpers;
    apiManager: ApiManager;
}

export const test = base.extend<PageFixture>({
    // eslint-disable-next-line no-empty-pattern
    user: async ({}, use) => {
        // Load users.json dynamically after auth.setup has created it
        const usersData = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../.auth/users.json'), 'utf-8'));
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await use((usersData as any).user1);
    },

    page: async ({ browser, user }, use) => {
        const userToUse = user;

        if (userToUse) {
            if (!userToUse.state) {
                throw new Error(`User ${userToUse.email} not authenticated. Run auth setup first.`);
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
        const userToUse = user;

        if (userToUse) {
            if (!userToUse.state) {
                throw new Error(`User ${userToUse.email} not authenticated. Run auth setup first.`);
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
