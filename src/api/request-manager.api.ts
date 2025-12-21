import { APIRequestContext } from '@playwright/test';
import { IncomeApi } from './income.api';
import { ExpenseApi } from './expense.api';
import { TaxApi } from './tax.api';
import { ReportApi } from './report.api';

export class ApiManager {
    public incomeApi: IncomeApi;
    public expenseApi: ExpenseApi;
    public taxApi: TaxApi;
    public reportApi: ReportApi;

    public constructor(request: APIRequestContext) {
        this.incomeApi = new IncomeApi(request);
        this.expenseApi = new ExpenseApi(request);
        this.taxApi = new TaxApi(request);
        this.reportApi = new ReportApi(request);
    }
}
