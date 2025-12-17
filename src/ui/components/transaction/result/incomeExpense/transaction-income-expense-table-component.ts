import { expect, Locator } from '@playwright/test';
import { TransactionTableComponent } from '../transaction-base-table-component';
import { ITransactionData } from 'src/models/transaction-interface';

export class TransactionIncomeExpenseTableComponent extends TransactionTableComponent {
    public readonly amountLocator: string = '.amount-cell';
    public readonly currencyLocator: string = '.currency-cell';
    public readonly cashLocator: string = '.cash-cell';
    public readonly commentLocator: string = '.comment-cell';
    public readonly actionsLocator: string = '.actions-cell';
    public readonly modifyButtonLocator: string = '.modify-btn';
    public readonly deleteButtonLocator: string = '.delete-btn';

    public amount(rowLocator: Locator): Locator {
        return rowLocator.locator(this.amountLocator);
    }

    public currency(rowLocator: Locator): Locator {
        return rowLocator.locator(this.currencyLocator);
    }

    public cash(rowLocator: Locator): Locator {
        return rowLocator.locator(this.cashLocator);
    }

    public comment(rowLocator: Locator): Locator {
        return rowLocator.locator(this.commentLocator);
    }

    public actions(rowLocator: Locator): Locator {
        return rowLocator.locator(this.actionsLocator);
    }

    public modifyButton(rowLocator: Locator): Locator {
        return rowLocator.locator(this.modifyButtonLocator);
    }

    public deleteButton(rowLocator: Locator): Locator {
        return rowLocator.locator(this.deleteButtonLocator);
    }

    public getRowData(dataFilter: ITransactionData): Locator {
        return this.page.locator('.table-wrapper [class*="table"] tbody tr', { hasText: dataFilter.comment });
    }

    public async verifyRowData(rowLocator: Locator, data: ITransactionData): Promise<void> {
        await rowLocator.waitFor({ state: 'visible' });
        await expect(this.amount(rowLocator)).toBeVisible();
        await expect(this.amount(rowLocator)).toHaveText(Number(data.amount!).toFixed(2).replace('.', ','));

        await expect(this.currency(rowLocator)).toBeVisible();
        await expect(this.currency(rowLocator)).toContainText(data.currency!);
        await expect(this.cash(rowLocator)).toBeVisible();
        await expect(this.cash(rowLocator)).toContainText(data.cash!);
        await expect(this.comment(rowLocator)).toBeVisible();
        await expect(this.comment(rowLocator)).toHaveText(data.comment!);

        await expect(this.modifyButton(rowLocator)).toBeVisible();
        await expect(this.deleteButton(rowLocator)).toBeVisible();
    }
}
