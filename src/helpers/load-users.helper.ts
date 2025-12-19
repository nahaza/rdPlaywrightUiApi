import fs from 'fs';
import path from 'path';
import { User } from '../models';

export const loadUsersData = (): Record<string, User> => {
    const usersFile = path.join(__dirname, '../../.auth/users.json');
    if (!fs.existsSync(usersFile)) {
        throw new Error(
            `${usersFile} not found. Please run 'npx playwright test --config=playwright.config.ts auth.setup.ts' first to authenticate users.`
        );
    }
    return JSON.parse(fs.readFileSync(usersFile, 'utf-8'));
};
