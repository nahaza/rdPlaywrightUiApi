import { Locator } from '@playwright/test';

export interface ITransactionData {
    date?: string;
    amount: number | string;
    currency?: string;
    cash?: string;
    comment?: string;
    type?: TransactionTypes;
}

export interface ITransactionTableComponent {
    get emptyTable(): Locator;
    get date(): Locator;

    verifyRowData?(locator: Locator, dataFilter: ITransactionData): Promise<void>;

    getRowData?(dataFilter: ITransactionData): Locator;
}

export enum TransactionTypes {
    INCOMES = 'incomes',
    EXPENSES = 'expenses'
}
