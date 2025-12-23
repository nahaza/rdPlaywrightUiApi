export interface Expense {
    id: string;
    userId: string;
    expense: number;
    comment: string;
    date: string;
    currency: string;
    cash: boolean;
}
