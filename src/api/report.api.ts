import { BaseApi } from './base.api';
import { ApiResponse, ReportData } from '../models';

export class ReportApi extends BaseApi {
    public async getReports(): Promise<ReportData[]> {
        const response = await this.request.get('api/v2.0/reports?pending=false');
        return await response.json();
    }

    public async getReport(reportData: { dtTo: string }): Promise<ReportData | undefined> {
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
        const response = await this.request.post('api/v2.0/reports/save', {
            data: reportData
        });
        return response;
    }

    public async unsubmitReport(reportData: { id: string }): Promise<ApiResponse> {
        const response = await this.request.post(`api/v2.0/reports/remove?repID=${reportData.id}`);
        return response;
    }

    public async getSubmittedAllReports(): Promise<ApiResponse> {
        const response = await this.request.get('api/v2.0/reports/saved');
        return response;
    }

    public async unsubmitAllReports(): Promise<void> {
        const reportsResponse = await this.getSubmittedAllReports();

        if (!reportsResponse || reportsResponse.status() !== 204) {
            return;
        }

        let reports: ReportData[] | null = null;
        try {
            reports = (await reportsResponse.json!()) as ReportData[];
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            console.log(`Response of api/v2.0/reports/saved does not have body: ${errorMessage}`);
            return;
        }

        if (!reports || reports.length === 0) {
            return;
        }

        for (const report of reports) {
            await this.unsubmitReport({ id: report.id });
        }
    }
}
