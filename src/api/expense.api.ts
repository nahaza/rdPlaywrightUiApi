import { BaseApi } from './base.api';
import { ApiResponse, Expense, Currency } from '../models';

export class ExpenseApi extends BaseApi {
    public async addExpense(expenseData: {
        Cash: boolean;
        Comment: string;
        Currency: Currency;
        Date: string;
        Expense: string;
    }): Promise<ApiResponse> {
        console.log('Adding expense with data:', expenseData);
        const response = await this.request.post('api/v2.0/expenses/add', {
            data: expenseData
        });
        return response;
    }

    public async deleteExpense(expenseData: { ID: string }): Promise<ApiResponse> {
        console.log('Deleting expense with data:', expenseData);
        const response = await this.request.post('api/v2.0/expenses/delete', {
            data: expenseData
        });
        return response;
    }

    public async getExpenses(): Promise<Expense[]> {
        const response = await this.request.get('api/v2.0/expenses');
        return await response.json();
    }

    public async removeAllExpenses(): Promise<void> {
        const expenses = await this.getExpenses();
        for (const expense of expenses) {
            await this.deleteExpense({ ID: expense.id });
        }
    }
}
