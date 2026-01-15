import { Page } from '@playwright/test';
import { LoginComponent } from './login-component';

export class HeaderComponent {
    public loginComponent: LoginComponent;

    public constructor(private page: Page) {
        this.page = page;
        this.loginComponent = new LoginComponent(page);
    }
}
