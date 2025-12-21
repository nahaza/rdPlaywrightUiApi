import { Page } from '@playwright/test';
import { ITransactionFilterComponent, ITransactionTableComponent } from 'src/models/index';
import { HeaderComponent, NavigationComponent } from 'src/ui/components/index';

export class BasePage<F extends ITransactionFilterComponent, T extends ITransactionTableComponent> {
    public header: HeaderComponent;
    public navigation: NavigationComponent;
    public filter: F;
    public table: T;

    public constructor(
        public page: Page,
        filterComponent: F,
        tableComponent: T
    ) {
        this.page = page;
        this.header = new HeaderComponent(page);
        this.navigation = new NavigationComponent(page);
        this.filter = filterComponent;
        this.table = tableComponent;
    }
}
