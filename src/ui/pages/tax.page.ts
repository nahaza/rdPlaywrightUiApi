import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { TransactionTaxReportFilterComponent, TransactionTaxTableComponent } from 'src/ui/components/index';

export class TaxPage extends BasePage<TransactionTaxReportFilterComponent, TransactionTaxTableComponent> {
    public constructor(page: Page) {
        super(page, new TransactionTaxReportFilterComponent(page), new TransactionTaxTableComponent(page));
    }
}
