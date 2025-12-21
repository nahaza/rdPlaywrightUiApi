import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';
import {
    TransactionIncomeExpenseFilterComponent,
    TransactionAddComponent,
    TransactionIncomeExpenseTableComponent
} from 'src/ui/components/index';
import { ITransactionData, TransactionTypes } from 'src/models/index';

export class IncomeExpensePage extends BasePage<TransactionIncomeExpenseFilterComponent, TransactionIncomeExpenseTableComponent> {
    public transactionAddComponent: TransactionAddComponent = new TransactionAddComponent(this.page);
    public type: TransactionTypes;

    public constructor(page: Page, type: TransactionTypes) {
        super(page, new TransactionIncomeExpenseFilterComponent(page), new TransactionIncomeExpenseTableComponent(page));
        this.type = type;
    }

    public async navigateTo(): Promise<void> {
        await this.page.goto(`/${this.type}`);
    }

    public async navigateToAndWaitForResponse(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes(`api/v2.0/${this.type}`) && resp.status() === 200),
            this.navigateTo()
        ]);
        await expect(this.transactionAddComponent.addTransactionButton).toBeVisible();
    }

    public async addTransaction(data: ITransactionData): Promise<void> {
        await this.transactionAddComponent.addTransaction(data);
    }
}
