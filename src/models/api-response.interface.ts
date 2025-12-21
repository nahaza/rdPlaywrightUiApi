export interface ApiResponse {
    status(): number;
    text?(): Promise<string>;
    json?(): Promise<unknown>;
}

export interface Income {
    id: string;
    userId: string;
    income: number;
    comment: string;
    date: string;
    currency: string;
    cash: boolean;
}

export interface Expense {
    id: string;
    userId: string;
    expense: number;
    comment: string;
    date: string;
    currency: string;
    cash: boolean;
}

export interface Tax {
    id: string;
    userId: string;
    sumIncomes: number;
    sumExpenses: number;
    amountEP: number;
    amountPDV: number;
    amountESV: number;
    dtFrom: string;
    dtTo: string;
    comment: string;
    taxPayed: boolean;
    amountMilitaryTax: number;
}

export interface ReportData {
    id: string;
    userId: string;
    sumIncomes: number;
    sumExpenses: number;
    amountEP: number;
    amountPDV: number;
    amountESV: number;
    dtFrom: string;
    dtTo: string;
    comment: string;
    amountMilitaryTax: number;
}
