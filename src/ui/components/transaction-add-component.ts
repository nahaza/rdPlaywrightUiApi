import { expect, Locator, Page, Response } from '@playwright/test';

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

    public async submitTransactionAndWaitForResponse(transactionType: 'incomes' | 'expenses'): Promise<Response> {
        const [response] = await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes(`api/v2.0/${transactionType}/add`) && resp.status() === 200),
            this.submitTransactionButton.click()
        ]);

        return response;
    }

    public async addTransaction(amount: string, comment: string, transactionType: 'incomes' | 'expenses'): Promise<void> {
        await this.addTransactionButton.click();
        expect(await this.amountInput.isVisible()).toBeTruthy();
        await this.amountInput.fill(amount);
        await this.commentInput.fill(comment);
        await this.submitTransactionAndWaitForResponse(transactionType);
    }
}
