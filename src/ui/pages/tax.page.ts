import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { TransactionTaxReportFilterComponent, TransactionTaxTableComponent } from 'src/ui/components/index';

export class TaxPage extends BasePage<TransactionTaxReportFilterComponent, TransactionTaxTableComponent> {
    public constructor(page: Page) {
        super(page, new TransactionTaxReportFilterComponent(page), new TransactionTaxTableComponent(page));
    }

    public async navigateTo(): Promise<void> {
        await this.page.goto('/taxes/all');
    }

    public async navigateToAndWaitForResponse(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes('api/v2/taxes') && resp.status() === 200),
            this.navigateTo()
        ]);
    }
}
