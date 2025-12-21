import { Page } from '@playwright/test';
import { IncomeExpensePage } from './income-expense.page';
import { TaxPage } from './tax.page';
import { ReportPage } from './report.page';
import { TransactionTypes } from 'src/models/transaction-interface';

export class PageManager {
    public incomePage: IncomeExpensePage;
    public expensePage: IncomeExpensePage;
    public taxPage: TaxPage;
    public reportPage: ReportPage;

    public constructor(page: Page) {
        this.incomePage = new IncomeExpensePage(page, TransactionTypes.INCOMES);
        this.expensePage = new IncomeExpensePage(page, TransactionTypes.EXPENSES);
        this.taxPage = new TaxPage(page);
        this.reportPage = new ReportPage(page);
    }
}
