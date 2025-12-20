import { Currency } from '../models';
import { faker } from '@faker-js/faker';
import { TaxAmount } from './tax-amount';

const getCurrentDate = (): string => {
    const today = new Date();
    return today.toISOString().split('T')[0];
};

const getFirstDayOfMonth = (): string => {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    return firstDay.toISOString().split('T')[0];
};

const getLastDayOfQuarter = (dateStr: string): string => {
    const [year, month] = dateStr.split('-').map(Number);
    const quarter = Math.floor((month - 1) / 3);
    const lastMonth = (quarter + 1) * 3;
    const lastDayOfMonth = new Date(year, lastMonth, 0).getDate();
    return `${year}-${String(lastMonth).padStart(2, '0')}-${String(lastDayOfMonth).padStart(2, '0')}`;
};

const generateTransactionAmount = (): string => {
    return faker.number.int({ min: 50, max: 5000 }).toString();
};

export const apiTestData = {
    generateIncomeData: (
        overrides?: Partial<{
            Cash: boolean;
            Comment: string;
            Date: string;
            Income: string;
            Currency: Currency;
        }>
    ) => ({
        Cash: false,
        Comment: faker.lorem.sentence(),
        Date: getCurrentDate(),
        Income: generateTransactionAmount(),
        Currency: Currency.UAH,
        ...overrides
    }),

    generateExpenseData: (
        overrides?: Partial<{
            Cash: boolean;
            Comment: string;
            Date: string;
            Expense: string;
            Currency: Currency;
        }>
    ) => ({
        Cash: false,
        Comment: faker.lorem.sentence(),
        Date: getCurrentDate(),
        Expense: generateTransactionAmount(),
        Currency: Currency.UAH,
        ...overrides
    }),

    generatePayTaxData: (
        taxId: string,
        overrides?: Partial<{
            Comment: string;
            Date: string;
            Expenses: number;
            FlatTax: number;
            Incomes: number;
            Payed: boolean;
            SSP: number;
            VAT: number;
        }>
    ) => ({
        Comment: faker.lorem.sentence(),
        Date: getCurrentDate(),
        Expenses: 122,
        FlatTax: 0,
        ID: taxId,
        Incomes: 121,
        Payed: true,
        SSP: TaxAmount.esv,
        VAT: 0,
        ...overrides
    }),

    generateUnpayTaxData: (
        taxId: string,
        overrides?: Partial<{
            Comment: string;
            Date: string;
            Expenses: number;
            FlatTax: number;
            Incomes: number;
            Payed: boolean;
            SSP: number;
            VAT: number;
        }>
    ) => ({
        Comment: faker.lorem.sentence(),
        Date: getCurrentDate(),
        Expenses: 122,
        FlatTax: 0,
        ID: taxId,
        Incomes: 121,
        Payed: true,
        SSP: 1760,
        VAT: 0,
        ...overrides
    }),

    generateReportData: (
        overrides?: Partial<{
            AmountEP: number;
            AmountESV: number;
            AmountMilitaryTax: number;
            AmountPDV: number;
            SumExpenses: number;
            SumFlatTax: string;
            SumIncomes: number;
            SumTaxes: number;
            TargetDate: string;
            dtFrom: string;
            dtTo: string;
            sExpenses: string;
        }>
    ) => {
        const AmountEP = TaxAmount.ep;
        const AmountESV = TaxAmount.esv;
        const AmountMilitaryTax = TaxAmount.militaryTax;
        const AmountPDV = 0;
        const SumTaxes = 0;
        const TargetDate = '2026-02-14';
        const dtFrom = getFirstDayOfMonth();
        const dtTo = getCurrentDate();
        const sExpenses = '';

        return {
            AmountEP,
            AmountESV,
            AmountMilitaryTax,
            AmountPDV,
            SumExpenses: 0,
            SumFlatTax: (AmountESV / 100).toFixed(2),
            SumIncomes: 0,
            SumTaxes,
            TargetDate,
            dtFrom,
            dtTo,
            sExpenses,
            ...overrides
        };
    }
};

export const dateHelpers = {
    getLastDayOfQuarter
};
