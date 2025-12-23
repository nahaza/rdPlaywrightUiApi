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

    public getIncome(rowLocator: Locator): Locator {
        return rowLocator.locator(this.incomeLocator);
    }

    public getExpense(rowLocator: Locator): Locator {
        return rowLocator.locator(this.expenseLocator);
    }

    public getSingleTax(rowLocator: Locator): Locator {
        return rowLocator.locator(this.singleTaxLocator);
    }

    public getSingleSocialContribution(rowLocator: Locator): Locator {
        return rowLocator.locator(this.singleSocialContributionLocator);
    }

    public getMilitaryTax(rowLocator: Locator): Locator {
        return rowLocator.locator(this.militaryTaxLocator);
    }

    public getVatTax(rowLocator: Locator): Locator {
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

        await expect(this.getIncome(rowLocator)).toBeVisible();
        const incomeText = await this.getIncome(rowLocator).textContent();
        await expect(extractAmountFromText(incomeText!), `Income ${formatAmount(data.income!)}`).toBe(formatAmount(data.income!));

        await expect(this.getExpense(rowLocator)).toBeVisible();
        const expenseText = await this.getExpense(rowLocator).textContent();
        await expect(extractAmountFromText(expenseText!), `Expense ${formatAmount(data.expense!)}`).toBe(formatAmount(data.expense!));
        await expect(this.getSingleTax(rowLocator)).toBeVisible();
        const singleTaxText = await this.getSingleTax(rowLocator).textContent();
        await expect(extractAmountFromText(singleTaxText!), `Single Tax ${formatAmount(TaxAmount.ep)}`).toBe(formatAmount(TaxAmount.ep));

        await expect(this.getSingleSocialContribution(rowLocator)).toBeVisible();
        const singleSocialText = await this.getSingleSocialContribution(rowLocator).textContent();
        await expect(extractAmountFromText(singleSocialText!), `Single Social Contribution ${formatAmount(TaxAmount.esv)}`).toBe(
            formatAmount(TaxAmount.esv)
        );
        await expect(this.getMilitaryTax(rowLocator)).toBeVisible();
        const militaryTaxText = await this.getMilitaryTax(rowLocator).textContent();
        await expect(extractAmountFromText(militaryTaxText!), `Military Tax ${formatAmount(TaxAmount.militaryTax)}`).toBe(
            formatAmount(TaxAmount.militaryTax)
        );

        await expect(this.getVatTax(rowLocator)).toBeVisible();
        const vatTaxText = await this.getVatTax(rowLocator).textContent();
        await expect(extractAmountFromText(vatTaxText!), `VAT ${formatAmount(TaxAmount.vat)}`).toBe(formatAmount(TaxAmount.vat));
    }
}
