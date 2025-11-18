import { APIRequestContext } from '@playwright/test';

export abstract class BaseApi {
    protected request: APIRequestContext;

    public constructor(request: APIRequestContext) {
        this.request = request;
    }
}
