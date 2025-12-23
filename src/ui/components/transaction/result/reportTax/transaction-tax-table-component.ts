import { expect, Locator } from '@playwright/test';
import { TransactionTaxReportBaseTableComponent } from './transaction-tax-report-base-table-component';
import { getCurrentDate, getMonthNameUkrainian } from 'src/helpers/helpers';
import { ITaxReportData } from 'src/models/transaction-interface';

export class TransactionTaxTableComponent extends TransactionTaxReportBaseTableComponent {
    public readonly monthLocator: string = '.month-cell';
    public readonly payButtonLocator: string = '.pay-btn';

    public getMonth(rowLocator: Locator): Locator {
        return rowLocator.locator(this.monthLocator);
    }

    public getPayButton(rowLocator: Locator): Locator {
        return rowLocator.locator(this.payButtonLocator);
    }

    public getQuarterContainer(quarter: string): Locator {
        return this.page.locator(`//div[@class='quarter-group'][.//h2[contains(text(), '${quarter}')]]`);
    }

    public get quarterHeader(): Locator {
        return this.page.locator('.quarter-header');
    }

    public get quarterSummary(): Locator {
        return this.page.locator('.quarter-summary-row .summary-label');
    }

    public get paidCount(): Locator {
        return this.page.locator('.paid-count');
    }

    public async verifyRowMonth(rowLocator: Locator, month: string): Promise<void> {
        await rowLocator.waitFor();

        await expect(this.getMonth(rowLocator)).toBeVisible();
        expect(await this.getMonth(rowLocator).textContent(), `Month ${month}`).toBe(month);
    }

    public async verifyRowData(rowLocator: Locator, data: ITaxReportData): Promise<void> {
        const month = getMonthNameUkrainian(data.date || getCurrentDate());

        await super.verifyRowData(rowLocator, data);
        await this.verifyRowMonth(rowLocator, month);
    }

    public async payTaxes(rowLocator: Locator): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes('api/v2/taxes/pay') && resp.status() === 200),
            this.getPayButton(rowLocator).click()
        ]);
    }
}
