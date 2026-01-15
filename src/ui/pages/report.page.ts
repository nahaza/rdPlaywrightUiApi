import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { TransactionReportTableComponent, TransactionTaxReportFilterComponent } from 'src/ui/components/index';

export class ReportPage extends BasePage<TransactionTaxReportFilterComponent, TransactionReportTableComponent> {
    public constructor(page: Page) {
        super(page, new TransactionTaxReportFilterComponent(page), new TransactionReportTableComponent(page));
    }

    public async navigateTo(): Promise<void> {
        await this.page.goto('/reports/all');
    }

    public async navigateToAndWaitForResponse(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes('api/v2.0/reports') && resp.status() === 200),
            this.navigateTo()
        ]);
    }
}
