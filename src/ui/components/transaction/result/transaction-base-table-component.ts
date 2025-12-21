import { Locator, Page } from '@playwright/test';

export class TransactionTableComponent {
    public constructor(protected page: Page) {}

    public get emptyTable(): Locator {
        return this.page.locator('[class*="table-page"] .empty-state');
    }

    public get date(): Locator {
        return this.page.locator('.date-cell');
    }

    public async verifyEmptyTable(): Promise<void> {
        await this.emptyTable.waitFor({ state: 'visible' });
    }
}
