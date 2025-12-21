import { expect, Locator } from '@playwright/test';
import { TransactionTableComponent } from '../transaction-base-table-component';
import { ITaxReportData } from 'src/models/transaction-interface';
import { TaxAmount } from 'src/test-data/tax-amount';
import { extractAmountFromText, formatAmount } from 'src/helpers/helpers';

export class TransactionTaxReportBaseTableComponent extends TransactionTableComponent {
    public readonly incomeLocator: string = '.income-amount';
    public readonly expenseLocator: string = '.expense-amount';
    public readonly singleTaxLocator: string = 'td.tax-amount:nth-child(4)';
    public readonly singleSocialContributionLocator: string = 'td.tax-amount:nth-child(5)';
    public readonly militaryTaxLocator: string = 'td.tax-amount:nth-child(6)';
    public readonly vatTaxLocator: string = 'td.tax-amount:nth-child(7)';
    public readonly amountLocator: string = '.amount-cell';
    public readonly currencyLocator: string = '.currency-cell';
    public readonly cashLocator: string = '.cash-cell';

    public income(rowLocator: Locator): Locator {
        return rowLocator.locator(this.incomeLocator);
    }

    public expense(rowLocator: Locator): Locator {
        return rowLocator.locator(this.expenseLocator);
    }

    public singleTax(rowLocator: Locator): Locator {
        return rowLocator.locator(this.singleTaxLocator);
    }

    public singleSocialContribution(rowLocator: Locator): Locator {
        return rowLocator.locator(this.singleSocialContributionLocator);
    }

    public militaryTax(rowLocator: Locator): Locator {
        return rowLocator.locator(this.militaryTaxLocator);
    }

    public vatTax(rowLocator: Locator): Locator {
        return rowLocator.locator(this.vatTaxLocator);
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

    public getRowData(dataFilter: ITaxReportData): Locator {
        return this.page.locator('.table-wrapper tbody tr').filter({ hasText: dataFilter.date });
    }

    public async verifyRowData(rowLocator: Locator, data: ITaxReportData): Promise<void> {
        await rowLocator.waitFor();

        await expect(this.income(rowLocator)).toBeVisible();
        const incomeText = await this.income(rowLocator).textContent();
        await expect(extractAmountFromText(incomeText!)).toBe(formatAmount(data.income!));

        await expect(this.expense(rowLocator)).toBeVisible();
        const expenseText = await this.expense(rowLocator).textContent();
        await expect(extractAmountFromText(expenseText!)).toBe(formatAmount(data.expense!));

        await expect(this.singleTax(rowLocator)).toBeVisible();
        const singleTaxText = await this.singleTax(rowLocator).textContent();
        await expect(extractAmountFromText(singleTaxText!)).toBe(formatAmount(TaxAmount.ep));

        await expect(this.singleSocialContribution(rowLocator)).toBeVisible();
        const singleSocialText = await this.singleSocialContribution(rowLocator).textContent();
        await expect(extractAmountFromText(singleSocialText!)).toBe(formatAmount(TaxAmount.esv));

        await expect(this.militaryTax(rowLocator)).toBeVisible();
        const militaryTaxText = await this.militaryTax(rowLocator).textContent();
        await expect(extractAmountFromText(militaryTaxText!)).toBe(formatAmount(TaxAmount.militaryTax));

        await expect(this.vatTax(rowLocator)).toBeVisible();
        const vatTaxText = await this.vatTax(rowLocator).textContent();
        await expect(extractAmountFromText(vatTaxText!)).toBe(formatAmount(TaxAmount.vat));
    }
}
