import { Locator } from '@playwright/test';
import { TransactionTableComponent } from '../transaction-base-table-component';

export class TransactionTaxReportBaseTableComponent extends TransactionTableComponent {
    public get income(): Locator {
        return this.page.locator('.income-amount');
    }

    public get expense(): Locator {
        return this.page.locator('.expense-amount');
    }

    public get singleTax(): Locator {
        return this.page.locator('td.tax-amount:nth-child(4)');
    }

    public get singleSocialContribution(): Locator {
        return this.page.locator('td.tax-amount:nth-child(5)');
    }

    public get militaryTax(): Locator {
        return this.page.locator('td.tax-amount:nth-child(6)');
    }

    public get vatTax(): Locator {
        return this.page.locator('td.tax-amount:nth-child(7)');
    }

    public get cancelButton(): Locator {
        return this.page.locator('.cancel-btn');
    }

    public get incomeSummary(): Locator {
        return this.page.locator('.income-summary');
    }

    public get expenseSummary(): Locator {
        return this.page.locator('.expense-summary');
    }

    public get singleTaxSummary(): Locator {
        return this.page.locator('td.tax-summary:nth-child(4)');
    }

    public get singleSocialContributionSummary(): Locator {
        return this.page.locator('td.tax-summary:nth-child(5)');
    }

    public get militaryTaxSummary(): Locator {
        return this.page.locator('td.tax-summary:nth-child(6)');
    }

    public get vatTaxSummary(): Locator {
        return this.page.locator('td.tax-summary:nth-child(7)');
    }
}
