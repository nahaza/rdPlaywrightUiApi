import { Locator } from '@playwright/test';
import { TransactionTaxReportBaseTableComponent } from './transaction-tax-report-base-table-component';

export class TransactionReportTableComponent extends TransactionTaxReportBaseTableComponent {
    public yearContainer(year: string): Locator {
        return this.page.locator(`//div[@class='year-group'][.//h2[contains(text(), '${year}')]]`);
    }

    public get yearHeader(): Locator {
        return this.page.locator('.year-header');
    }

    public get quarter(): Locator {
        return this.page.locator('.reports-table td:first-child');
    }

    public get submitButton(): Locator {
        return this.page.locator('.submit-btn');
    }

    public get detailsButton(): Locator {
        return this.page.locator('.details-btn');
    }

    public get yearSummary(): Locator {
        return this.page.locator('.year-summary-row .summary-label');
    }

    public get statusCount(): Locator {
        return this.page.locator('.status-count');
    }
}
