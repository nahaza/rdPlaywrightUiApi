import { Locator } from '@playwright/test';
import { TransactionTaxReportBaseTableComponent } from './transaction-tax-report-base-table-component';

export class TransactionTaxTableComponent extends TransactionTaxReportBaseTableComponent {
    public quarterContainer(quarter: string): Locator {
        return this.page.locator(`//div[@class='quarter-group'][.//h2[contains(text(), '${quarter}')]]`);
    }

    public get quarterHeader(): Locator {
        return this.page.locator('.quarter-header');
    }

    public get quarter(): Locator {
        return this.page.locator('.reports-table td:first-child');
    }

    public get payButton(): Locator {
        return this.page.locator('.pay-btn');
    }

    public get quarterSummary(): Locator {
        return this.page.locator('.quarter-summary-row .summary-label');
    }

    public get paidCount(): Locator {
        return this.page.locator('.paid-count');
    }
}
