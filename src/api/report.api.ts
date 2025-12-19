import { BaseApi } from './base.api';
import { ApiResponse, ReportData } from '../models';

export class ReportApi extends BaseApi {
    public async getReports(): Promise<ReportData[]> {
        const response = await this.request.get('api/v2.0/reports?pending=false');
        return await response.json();
    }

    public async getReport(reportData: { dtTo: string }): Promise<ReportData | undefined> {
        console.log('Getting report with data:', reportData);
        const reports = await this.getReports();
        const report = reports.find((r: ReportData) => r.dtTo.includes(reportData.dtTo));
        return report;
    }

    public async submitReport(reportData: {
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
    }): Promise<ApiResponse> {
        console.log('Submitting report with data:', reportData);
        const response = await this.request.post('api/v2.0/reports/save', {
            data: reportData
        });
        return response;
    }

    public async unsubmitReport(reportData: { id: string }): Promise<ApiResponse> {
        console.log('Removing report submission with data:', reportData);
        const response = await this.request.post(`api/v2.0/reports/remove?repID=${reportData.id}`);
        return response;
    }

    public async getSubmittedAllReports(): Promise<ReportData[]> {
        const response = await this.request.get('api/v2.0/reports/saved');
        return await response.json();
    }

    public async unsubmitAllReports(): Promise<void> {
        const reports = await this.getSubmittedAllReports();
        if (!reports) {
            console.log('No submitted reports found.');
            return;
        }
        for (const report of reports) {
            await this.unsubmitReport({ id: report.id });
        }
    }
}
