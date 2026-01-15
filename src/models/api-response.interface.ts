export interface ApiResponse {
    status(): number;
    text?(): Promise<string>;
    json?(): Promise<unknown>;
}
