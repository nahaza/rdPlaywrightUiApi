import { expect, Locator, Page, Response } from '@playwright/test';

export class LoginComponent {
    public constructor(private page: Page) {}

    public get signIn(): Locator {
        return this.page.locator('.signin-button');
    }

    public get email(): Locator {
        return this.page.locator('input[type="email"]');
    }

    public get password(): Locator {
        return this.page.locator('input[type="password"]');
    }

    public get submitButton(): Locator {
        return this.page.locator('button[type="submit"]');
    }

    public get userInfo(): Locator {
        return this.page.locator('.user-info');
    }

    public async submitAndWaitForResponse(): Promise<Response> {
        const [response] = await Promise.all([
            this.page.waitForResponse(
                (resp) => resp.url().includes('/api/react/authenticate/login') && resp.status() === 200,
                { timeout: 30000 }
            ),
            this.submitButton.click()
        ]);

        return response;
    }

    public async login(email: string, password: string): Promise<void> {
        await this.signIn.click();
        await this.email.fill(email);
        await this.password.fill(password);
        await this.submitAndWaitForResponse();

        await expect(this.userInfo).toBeVisible();
    }

    public get welcomeTitle(): Locator {
        return this.page.locator('.main-content h1');
    }
}

export class HeaderComponent {
    public loginComponent: LoginComponent;

    public constructor(private page: Page) {
        this.page = page;
        this.loginComponent = new LoginComponent(page);
    }
}
