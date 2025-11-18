import { Locator, Page } from '@playwright/test';

export class TransactionTableComponent {
    public constructor(private page: Page) {}

    public get emptyTable(): Locator {
        return this.page.locator('[class*="table-page"] .empty-state');
    }
}
