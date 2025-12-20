import { faker } from '@faker-js/faker/locale/zh_TW';
import { ITransactionData } from 'src/models/transaction-interface';

export class Helpers {
    public generateRandomTransaction(data: ITransactionData): ITransactionData {
        const amount = data.amount ?? faker.finance.amount({ dec: 0 });
        const comment = data.comment ?? faker.finance.transactionDescription();
        const currency = data.currency ?? 'UAH';
        const cash = data.cash ?? 'Ні';
        const type = data.type;

        return { amount, comment, currency, cash, type };
    }
}

export function formatAmount(amount: number | string): string {
    return Number(amount).toFixed(2).replace('.', ',');
}
