import { BaseApi } from './base.api';

export class TaxApi extends BaseApi {
    public async getTaxes(): Promise<any> {
        const response = await this.request.get('api/v2/taxes');
        return await response.json();
    }

    public async getTax(taxData: { dtTo: string }): Promise<any> {
        console.log('Getting tax with data:', taxData);
        const taxes = await this.getTaxes();
        const tax = taxes.find((t: { dtTo: string }) => t.dtTo.includes(taxData.dtTo));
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
    }): Promise<any> {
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
    }): Promise<any> {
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
}
