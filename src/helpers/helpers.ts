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

export function formatAmount(amount: string | number): string {
    return Number(amount).toFixed(2).replace('.', ',');
}

export function extractAmountFromText(text: string, moneySign = 'грн'): string {
    return text
        .replace(new RegExp(`\\s*${moneySign}\\s*`, 'g'), '')
        .replace(/\s/g, '')
        .trim();
}

export function getCurrentDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

export function getFirstDayOfMonth(): string {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    return firstDay.toISOString().split('T')[0];
}

export function getLastDayOfQuarter(dateStr: string): string {
    const [year, month] = dateStr.split('-').map(Number);
    const quarter = Math.floor((month - 1) / 3);
    const lastMonth = (quarter + 1) * 3;
    const lastDayOfMonth = new Date(year, lastMonth, 0).getDate();
    return `${year}-${String(lastMonth).padStart(2, '0')}-${String(lastDayOfMonth).padStart(2, '0')}`;
}

export function getMonthNameUkrainian(dateStr: string): string {
    const monthsUkrainian = [
        'Січень',
        'Лютий',
        'Березень',
        'Квітень',
        'Травень',
        'Червень',
        'Липень',
        'Серпень',
        'Вересень',
        'Жовтень',
        'Листопад',
        'Грудень'
    ];
    const [, month] = dateStr.split('-').map(Number);
    return monthsUkrainian[month - 1];
}

export function getQuarterRomanNumeral(dateStr: string): string {
    const [, month] = dateStr.split('-').map(Number);
    const quarter = Math.ceil(month / 3);
    const romanNumerals = ['I', 'II', 'III', 'IV'];
    return romanNumerals[quarter - 1];
}

export function getDeadlineDate(dateStr: string, daysToAdd = 45): string {
    const date = new Date(dateStr);
    date.setDate(date.getDate() + daysToAdd);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
}
