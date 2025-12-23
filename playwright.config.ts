import { defineConfig } from '@playwright/test';

import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
    testDir: './tests',
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: 1,
    reporter: 'html',
    timeout: 60000,
    use: {
        trace: 'on-first-retry',
        baseURL: 'https://new.fophelp.pro',
        navigationTimeout: 30000,
        actionTimeout: 10000
    },
    projects: [
        {
            name: 'auth-setup',
            testMatch: /auth\.setup\.ts/
        },
        {
            name: 'chromium',
            testDir: './tests',
            testIgnore: /auth\.setup\.ts/,
            dependencies: ['auth-setup']
        }
    ]
});
