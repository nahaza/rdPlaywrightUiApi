import { expect, Locator } from '@playwright/test';
import { TransactionTaxReportBaseTableComponent } from './transaction-tax-report-base-table-component';
import { ITaxReportData } from 'src/models/transaction-interface';
import { getCurrentDate, getDeadlineDate, getLastDayOfQuarter, getQuarterRomanNumeral } from 'src/helpers/helpers';
import { elementText } from 'src/test-data/element-text';

export class TransactionReportTableComponent extends TransactionTaxReportBaseTableComponent {
    public readonly quarterLocator: string = 'td:first-child';

    public getQuarter(rowLocator: Locator): Locator {
        return rowLocator.locator(this.quarterLocator);
    }

    public getYearContainer(year: string): Locator {
        return this.page.locator(`//div[@class='year-group'][.//h2[contains(text(), '${year}')]]`);
    }

    public get dateReportTo(): Locator {
        return this.page.locator('.date-cell');
    }

    public get statusReport(): Locator {
        return this.page.locator('.status-cell');
    }

    public get yearHeader(): Locator {
        return this.page.locator('.year-header');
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

    public async verifyRowQuarter(rowLocator: Locator, quarterName: string): Promise<void> {
        await rowLocator.waitFor();

        await expect(this.getQuarter(rowLocator)).toBeVisible();
        expect(await this.getQuarter(rowLocator).textContent(), `Quarter ${quarterName}`).toBe(quarterName);
    }

    public async verifyRowData(rowLocator: Locator, data: ITaxReportData, status = elementText.statusReportText.pending): Promise<void> {
        const quarter = getQuarterRomanNumeral(getCurrentDate());
        const reportToDate = getDeadlineDate(getLastDayOfQuarter(getCurrentDate()));

        await super.verifyRowData(rowLocator, data);
        await this.verifyRowQuarter(rowLocator, `${quarter} квартал`);
        await expect(this.dateReportTo, `Report to date ${reportToDate}`).toContainText(reportToDate);
        await expect(this.statusReport, `Status ${status}`).toContainText(status);
    }
}
