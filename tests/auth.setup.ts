import { test as setup, expect } from '@playwright/test';
import { LoginComponent } from '../src/ui/components/header/login-component';
import { StorageState, User } from '../src/models';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const usersFile = path.join(__dirname, '../src/test-data/users.json');

// Create users.json from environment variables
const createUsersFromEnv = (): Record<string, User> => {
    const users: Record<string, User> = {};
    let userIndex = 1;

    while (process.env[`USER${userIndex}_EMAIL`]) {
        const email = process.env[`USER${userIndex}_EMAIL`];
        const password = process.env[`USER${userIndex}_PASSWORD`];

        if (!email || !password) {
            throw new Error(`USER${userIndex}_EMAIL and USER${userIndex}_PASSWORD must be set in .env`);
        }

        users[`user${userIndex}`] = {
            email,
            password,
            state: null
        };

        userIndex++;
    }

    if (Object.keys(users).length === 0) {
        throw new Error('No users found in environment variables. Add USER1_EMAIL and USER1_PASSWORD to .env');
    }

    // Create test-data directory if it doesn't exist
    const testDataDir = path.dirname(usersFile);
    if (!fs.existsSync(testDataDir)) {
        fs.mkdirSync(testDataDir, { recursive: true });
    }

    return users;
};

const usersData = createUsersFromEnv();

setup('authenticate as user', async ({ browser }) => {
    const updatedUsers: Record<string, User> = { ...usersData };

    for (const [userName, user] of Object.entries(usersData)) {
        const context = await browser.newContext();
        const page = await context.newPage();
        const loginComponent = new LoginComponent(page);

        await page.goto('/');
        await loginComponent.login(user.email, user.password);

        await expect(loginComponent.submitButton).toHaveCount(0);
        expect(await loginComponent.welcomeTitle.isVisible()).toBeTruthy();

        const storageState = await context.storageState();
        updatedUsers[userName].state = storageState as StorageState;

        await context.close();
    }

    fs.writeFileSync(usersFile, JSON.stringify(updatedUsers, null, 4), 'utf-8');
});
