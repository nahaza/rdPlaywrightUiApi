import { Locator, expect } from '@playwright/test';
import { TransactionFilterComponent } from './transaction-base-filter-component';

export class TransactionTaxReportFilterComponent extends TransactionFilterComponent {
    public get incomeTotal(): Locator {
        return this.page.locator('.income-total');
    }

    public get expenseTotal(): Locator {
        return this.page.locator('.expense-total');
    }

    public get taxTotal(): Locator {
        return this.page.locator('.tax-total');
    }

    public get legendTable(): Locator {
        return this.page.locator('.table-legend');
    }

    public async validateTransactionFilterVisibility(): Promise<void> {
        await super.validateTransactionFilterVisibility();
        await expect(this.legendTable).toBeVisible();
    }
}
