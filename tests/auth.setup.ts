import { test as setup, expect } from '@playwright/test';
import { LoginComponent } from '../src/ui/components/header/login-component';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const authDir = path.join(__dirname, '../.auth');

const createUsersFromEnv = (): Record<string, { email: string; password: string }> => {
    const users: Record<string, { email: string; password: string }> = {};

    Object.keys(process.env).forEach((key) => {
        const match = key.match(/^USER[_]?(.+)_EMAIL$/i);
        if (match) {
            const userName = match[1].toLowerCase();
            const email = process.env[key];
            const password = process.env[key.replace('_EMAIL', '_PASSWORD')];

            if (!email || !password) {
                throw new Error(`${key} and ${key.replace('_EMAIL', '_PASSWORD')} must be set in .env`);
            }

            users[userName] = { email, password };
        }
    });

    if (Object.keys(users).length === 0) {
        throw new Error(
            'No users found in environment variables. Add USER*_EMAIL and USER*_PASSWORD to .env (e.g., USER1_EMAIL, USER_FIRST_EMAIL)'
        );
    }

    if (!fs.existsSync(authDir)) {
        fs.mkdirSync(authDir, { recursive: true });
    }

    return users;
};

const usersData = createUsersFromEnv();

setup('authenticate as user', async ({ browser }) => {
    for (const [userName, credentials] of Object.entries(usersData)) {
        const context = await browser.newContext();
        const page = await context.newPage();
        const loginComponent = new LoginComponent(page);

        await page.goto('/');
        await loginComponent.login(credentials.email, credentials.password);

        await expect(loginComponent.submitButton).toHaveCount(0);
        expect(await loginComponent.welcomeTitle.isVisible()).toBeTruthy();

        const storageState = await context.storageState();

        const stateFile = path.join(authDir, `${userName}.json`);
        fs.writeFileSync(stateFile, JSON.stringify(storageState, null, 2), 'utf-8');
        console.log(`Storage state saved for ${userName} to ${stateFile}`);

        await context.close();
    }
});
