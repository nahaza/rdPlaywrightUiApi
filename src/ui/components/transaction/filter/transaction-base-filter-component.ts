import { Locator, Page, expect } from '@playwright/test';

export class TransactionFilterComponent {
    public constructor(protected page: Page) {}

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

    public async validateTransactionFilterVisibility(): Promise<void> {
        await expect(this.filterContainer).toBeVisible();
        await expect(this.resultsCount).toBeVisible();
        await expect(this.summaryLabel).toBeVisible();
        await expect(this.summaryAmount).toBeVisible();
        await expect(this.filterYear).toBeVisible();
        await expect(this.filterMonth).toBeVisible();
    }
}
