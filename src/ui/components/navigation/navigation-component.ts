import { Locator, Page } from '@playwright/test';

export class NavigationComponent {
    public constructor(private page: Page) {}

    public get incomes(): Locator {
        return this.page.locator('[href="/incomes"]');
    }

    public get expenses(): Locator {
        return this.page.locator('[href="/expenses"]');
    }

    public get taxes(): Locator {
        return this.page.locator('//div[@class="nav-item "][.//a[@href="/taxes/all"]]');
    }

    public get taxesAll(): Locator {
        return this.page.locator('[href="/taxes/all"]');
    }

    public get reports(): Locator {
        return this.page.locator('//div[@class="nav-item "][.//a[@href="/reports/all"]]');
    }

    public get reportsAll(): Locator {
        return this.page.locator('[href="/reports/all"]');
    }

    public async incomesClickAndWaitForResponse(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes('api/v2.0/incomes') && resp.status() === 200),
            this.incomes.click()
        ]);
    }

    public async expensesClickAndWaitForResponse(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes('api/v2.0/expenses') && resp.status() === 200),
            this.expenses.click()
        ]);
    }

    public async taxesClickAndWaitForResponse(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes('api/v2/taxes') && resp.status() === 200),
            await this.taxes.hover(),
            await this.taxesAll.click()
        ]);
    }

    public async reportsClickAndWaitForResponse(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes('api/v2.0/reports') && resp.status() === 200),
            await this.reports.hover(),
            await this.reportsAll.click()
        ]);
    }
}
