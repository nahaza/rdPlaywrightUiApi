import { expect, Locator, Response } from '@playwright/test';
import { TransactionTableComponent } from '../transaction-base-table-component';
import { ITransactionData, TransactionTypes } from 'src/models/transaction-interface';
import { elementText } from 'src/test-data/element-text';

export class TransactionIncomeExpenseTableComponent extends TransactionTableComponent {
    public readonly amountLocator: string = '.amount-cell';
    public readonly currencyLocator: string = '.currency-cell';
    public readonly cashLocator: string = '.cash-cell';
    public readonly commentLocator: string = '.comment-cell';
    public readonly actionsLocator: string = '.actions-cell';
    public readonly modifyButtonLocator: string = '.modify-btn';
    public readonly deleteButtonLocator: string = '.delete-btn';

    public getAmount(rowLocator: Locator): Locator {
        return rowLocator.locator(this.amountLocator);
    }

    public getCurrency(rowLocator: Locator): Locator {
        return rowLocator.locator(this.currencyLocator);
    }

    public getCash(rowLocator: Locator): Locator {
        return rowLocator.locator(this.cashLocator);
    }

    public getComment(rowLocator: Locator): Locator {
        return rowLocator.locator(this.commentLocator);
    }

    public getActions(rowLocator: Locator): Locator {
        return rowLocator.locator(this.actionsLocator);
    }

    public getModifyButton(rowLocator: Locator): Locator {
        return rowLocator.locator(this.modifyButtonLocator);
    }

    public getDeleteButton(rowLocator: Locator): Locator {
        return rowLocator.locator(this.deleteButtonLocator);
    }

    public getRowData(dataFilter: ITransactionData): Locator {
        return this.page.locator('.table-wrapper [class*="table"] tbody tr', { hasText: dataFilter.comment });
    }

    public async verifyRowData(rowLocator: Locator, data: ITransactionData): Promise<void> {
        const amount = Number(data.amount!).toFixed(2).replace('.', ',');
        await rowLocator.waitFor();
        await expect(this.getAmount(rowLocator)).toBeVisible();
        await expect(this.getAmount(rowLocator), `Amount ${amount}`).toHaveText(amount);

        await expect(this.getCurrency(rowLocator)).toBeVisible();
        await expect(this.getCurrency(rowLocator), `Currency ${data.currency!}`).toContainText(data.currency!);
        await expect(this.getCash(rowLocator)).toBeVisible();
        await expect(this.getCash(rowLocator), `Cash ${data.cash!}`).toContainText(data.cash!);
        await expect(this.getComment(rowLocator)).toBeVisible();
        await expect(this.getComment(rowLocator), `Comment ${data.comment!}`).toHaveText(data.comment!);
        await expect(this.getModifyButton(rowLocator)).toBeVisible();
        await expect(this.getDeleteButton(rowLocator)).toBeVisible();
    }

    public async deleteTransactionAndWaitForResponse(rowLocator: Locator, transactionType: TransactionTypes): Promise<Response> {
        this.page.on('dialog', async (dialog) => {
            expect(dialog.type()).toBe('confirm');
            expect(dialog.message()).toContain(elementText.deleteConfirmationText);
            await dialog.accept();
        });

        const [response] = await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes(`api/v2.0/${transactionType}/delete`) && resp.status() === 200),
            this.getDeleteButton(rowLocator).click()
        ]);

        return response;
    }
}
