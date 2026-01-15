import { Locator } from '@playwright/test';

export interface ITransactionFilterComponent {
    get filterContainer(): Locator;
    get resultsCount(): Locator;
    get summary(): Locator;
    get summaryLabel(): Locator;
    get summaryAmount(): Locator;
    get filterYear(): Locator;
    get filterMonth(): Locator;
    validateTransactionFilterVisibility(): Promise<void>;
}
