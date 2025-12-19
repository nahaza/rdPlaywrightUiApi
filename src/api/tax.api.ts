import { BaseApi } from './base.api';
import { ApiResponse, Tax } from '../models';
import { expect } from '@playwright/test';

export class TaxApi extends BaseApi {
    public async getTaxes(): Promise<Tax[]> {
        const response = await this.request.get('api/v2/taxes');
        return await response.json();
    }

    public async getTax(taxData: { dtTo: string }): Promise<Tax | undefined> {
        console.log('Getting tax with data:', taxData);
        const taxes = await this.getTaxes();
        const tax = taxes.find((t: Tax) => t.dtTo.includes(taxData.dtTo));
        return tax;
    }

    public async payTax(taxData: {
        Comment: string;
        Date: string;
        Expenses: number;
        FlatTax: number;
        ID: string;
        Incomes: number;
        Payed: boolean;
        SSP: number;
        VAT: number;
    }): Promise<ApiResponse> {
        console.log('Paying tax with data:', taxData);
        const response = await this.request.post('api/v2/taxes/pay', {
            data: taxData
        });
        return response;
    }

    public async unpayTax(taxData: {
        Comment: string;
        Date: string;
        Expenses: number;
        FlatTax: number;
        ID: string;
        Incomes: number;
        Payed: boolean;
        SSP: number;
        VAT: number;
    }): Promise<ApiResponse> {
        console.log('Removing paid tax with data:', taxData);
        const response = await this.request.post('api/v2/taxes/remove', {
            data: taxData
        });
        return response;
    }

    public async unpayAllTaxes(): Promise<void> {
        const taxes = await this.getTaxes();
        for (const tax of taxes) {
            if (tax.taxPayed) {
                await this.unpayTax({
                    Comment: tax.comment,
                    Date: tax.dtTo,
                    Expenses: tax.sumExpenses,
                    FlatTax: 0,
                    ID: tax.id,
                    Incomes: tax.sumIncomes,
                    Payed: true,
                    SSP: tax.amountESV,
                    VAT: tax.amountPDV
                });
            }
        }
    }

    public verifyTax(
        lastDayOfQuarter: string,
        currentTax: Tax,
        reportPayload: {
            AmountEP: number;
            AmountESV: number;
            AmountMilitaryTax: number;
            AmountPDV: number;
            SumExpenses: number;
            SumIncomes: number;
        }
    ): void {
        expect(currentTax).toBeDefined();
        expect(currentTax.id).toBeDefined();
        expect(currentTax.sumIncomes).toBe(reportPayload.SumIncomes);
        expect(currentTax.sumExpenses).toBe(reportPayload.SumExpenses);
        expect(currentTax.amountEP).toBe(reportPayload.AmountEP);
        expect(currentTax.amountPDV).toBe(reportPayload.AmountPDV);
        expect(currentTax.amountESV).toBe(reportPayload.AmountESV);
        expect(currentTax.dtTo).toContain(lastDayOfQuarter);
        expect(currentTax.taxPayed).toBe(false);
        expect(currentTax.amountMilitaryTax).toBe(reportPayload.AmountMilitaryTax);
    }
}
