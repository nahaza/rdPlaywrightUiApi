import { Currency } from '../models';
import { faker } from '@faker-js/faker';
import { TaxAmount } from './tax-amount';
import { getCurrentDate, getFirstDayOfMonth } from 'src/helpers/helpers';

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
        Expenses: 0,
        FlatTax: 0,
        ID: taxId,
        Incomes: 0,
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
        Expenses: 0,
        FlatTax: 0,
        ID: taxId,
        Incomes: 0,
        Payed: true,
        SSP: TaxAmount.esv,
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
            SumFlatTax: AmountESV.toFixed(2),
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
