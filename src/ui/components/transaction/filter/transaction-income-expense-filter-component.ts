import { Locator, expect } from '@playwright/test';
import { TransactionFilterComponent } from './transaction-base-filter-component';

export class TransactionIncomeExpenseFilterComponent extends TransactionFilterComponent {
    public get currencyTotal(): Locator {
        return this.page.locator('.currency-total');
    }

    public get filterGroup(): Locator {
        return this.page.locator('.grouping-filter');
    }

    public get addTransactionButton(): Locator {
        return this.page.locator('.add-button');
    }

    public async validateTransactionFilterVisibility(): Promise<void> {
        await super.validateTransactionFilterVisibility();
        await expect(this.filterGroup).toBeVisible();
        await expect(this.addTransactionButton).toBeVisible();
    }
}
