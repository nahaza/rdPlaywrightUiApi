import { Locator, Page, expect } from '@playwright/test';

export class TransactionFilterComponent {
    public constructor(private page: Page) {}

    public get filterContainer(): Locator {
        return this.page.locator('.filters-section');
    }

    public get resultsCount(): Locator {
        return this.page.locator('.results-count-header');
    }
    public get summary(): Locator {
        return this.page.locator('[class*="summary-item"]');
    }
    public get summaryLabel(): Locator {
        return this.page.locator('.summary-label');
    }

    public get summaryAmount(): Locator {
        return this.page.locator('.summary-value');
    }

    public get filterYear(): Locator {
        return this.page.locator('.year-filter');
    }

    public get filterMonth(): Locator {
        return this.page.locator('.month-filter');
    }

    public get filterGroup(): Locator {
        return this.page.locator('.grouping-filter');
    }

    public get legendTable(): Locator {
        return this.page.locator('.table-legend');
    }

    public async validateTransactionFilterVisibility(): Promise<void> {
        expect(await this.filterContainer.isVisible()).toBeTruthy();
        expect(await this.resultsCount.isVisible()).toBeTruthy();
        expect(await this.summaryLabel.isVisible()).toBeTruthy();
        expect(await this.summaryAmount.isVisible()).toBeTruthy();
        expect(await this.filterYear.isVisible()).toBeTruthy();
        expect(await this.filterMonth.isVisible()).toBeTruthy();
    }
}
