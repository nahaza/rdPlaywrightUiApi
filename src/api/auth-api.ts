import { LoginRequestDto, LoginResponseDto } from 'src/models/auth.dto';
import { BaseApi } from './base-api';
import { expect } from '@playwright/test';

export class AuthService extends BaseApi {
    public async login(data: LoginRequestDto): Promise<LoginResponseDto> {
        const response = await this.request.post('/api/react/authenticate/login', {
            data: {
                username: data.username,
                password: data.password
            }
        });
        expect(response.status()).toBe(200);
        const responseData: LoginResponseDto = await response.json();
        return responseData;
    }
}
