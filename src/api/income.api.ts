import { BaseApi } from './base.api';

export class IncomeApi extends BaseApi {
    public async addIncome(incomeData: { Cash: boolean; Comment: string; Currency: string; Date: string; Income: string }): Promise<any> {
        console.log('Adding income with data:', incomeData);
        const response = await this.request.post('api/v2.0/incomes/add', {
            data: incomeData
        });
        return response;
    }

    public async deleteIncome(incomeData: { ID: string }): Promise<any> {
        console.log('Deleting income with data:', incomeData);
        const response = await this.request.post('api/v2.0/incomes/delete', {
            data: incomeData
        });
        return response;
    }

    public async getIncomes(): Promise<any> {
        const response = await this.request.get('api/v2.0/incomes');
        return await response.json();
    }

    public async removeAllIncomes(): Promise<void> {
        const incomes = await this.getIncomes();
        for (const income of incomes) {
            await this.deleteIncome({ ID: income.id });
        }
    }
}
