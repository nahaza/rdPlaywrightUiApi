import { expect, Locator, Page, Response } from '@playwright/test';
import { ITransactionData, TransactionTypes } from 'src/models/transaction-interface';

export class TransactionAddComponent {
    public constructor(private page: Page) {}

    public get addTransactionButton(): Locator {
        return this.page.locator('.add-button');
    }

    public get amountInput(): Locator {
        return this.page.locator('#amount');
    }

    public get commentInput(): Locator {
        return this.page.locator('#comment');
    }

    public get submitTransactionButton(): Locator {
        return this.page.locator('button[type="submit"]');
    }

    public async submitTransactionAndWaitForResponse(transactionType: TransactionTypes): Promise<Response> {
        const [response] = await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes(`api/v2.0/${transactionType}/add`) && resp.status() === 200),
            this.submitTransactionButton.click()
        ]);

        return response;
    }

    public async addTransaction(data: ITransactionData): Promise<void> {
        await this.addTransactionButton.click();
        expect(await this.amountInput.isVisible()).toBeTruthy();
        await this.amountInput.fill(data.amount!.toLocaleString());
        await this.commentInput.fill(data.comment!);
        await this.submitTransactionAndWaitForResponse(data.type!);
    }
}
