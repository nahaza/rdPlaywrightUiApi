import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { TransactionReportTableComponent, TransactionTaxReportFilterComponent } from 'src/ui/components/index';

export class ReportPage extends BasePage<TransactionTaxReportFilterComponent, TransactionReportTableComponent> {
    public constructor(page: Page) {
        super(page, new TransactionTaxReportFilterComponent(page), new TransactionReportTableComponent(page));
    }
}
