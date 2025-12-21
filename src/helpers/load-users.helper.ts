import fs from 'fs';
import path from 'path';
import { User } from '../models';

export const loadUsersData = (): Record<string, User> => {
    const usersFile = path.join(__dirname, '../test-data/users.json');
    if (!fs.existsSync(usersFile)) {
        throw new Error(`${usersFile} not found. Please run auth setup first.`);
    }
    return JSON.parse(fs.readFileSync(usersFile, 'utf-8'));
};
