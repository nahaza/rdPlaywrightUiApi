import { Locator } from '@playwright/test';

export interface ITransactionData {
    date?: string;
    amount: number | string;
    currency?: string;
    cash?: string;
    comment?: string;
    type?: TransactionTypes;
}

export interface ITaxReportData {
    date?: string;
    income?: number | string;
    expense?: number | string;
    singleTax?: number | string;
    singleSocialContribution?: number | string;
    militaryTax?: number | string;
    vatTax?: number | string;
    action?: string;
}

export interface ITransactionTableComponent {
    get emptyTable(): Locator;
    get date(): Locator;

    verifyRowData?(locator: Locator, dataFilter: ITransactionData | ITaxReportData): Promise<void>;

    getRowData?(dataFilter: ITransactionData | ITaxReportData): Locator;
}

export enum TransactionTypes {
    INCOMES = 'incomes',
    EXPENSES = 'expenses'
}
