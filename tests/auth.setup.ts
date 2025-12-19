import { test as setup, expect } from '@playwright/test';
import { LoginComponent } from '../src/ui/components/header/login-component';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const authDir = path.join(__dirname, '../.auth');

const createUsersFromEnv = (): Record<string, { email: string; password: string }> => {
    const users: Record<string, { email: string; password: string }> = {};
    let userIndex = 1;

    while (process.env[`USER${userIndex}_EMAIL`]) {
        const email = process.env[`USER${userIndex}_EMAIL`];
        const password = process.env[`USER${userIndex}_PASSWORD`];

        if (!email || !password) {
            throw new Error(`USER${userIndex}_EMAIL and USER${userIndex}_PASSWORD must be set in .env`);
        }

        users[`user${userIndex}`] = { email, password };
        userIndex++;
    }

    if (Object.keys(users).length === 0) {
        throw new Error('No users found in environment variables. Add USER1_EMAIL and USER1_PASSWORD to .env');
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

        // Save storage state to .auth/user1.json, .auth/user2.json, etc.
        const stateFile = path.join(authDir, `${userName}.json`);
        fs.writeFileSync(stateFile, JSON.stringify(storageState, null, 2), 'utf-8');
        console.log(`Storage state saved for ${userName} to ${stateFile}`);

        await context.close();
    }
});
