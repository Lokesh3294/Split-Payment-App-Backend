import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './DTOs/signup.dto';
import { LoginDto } from './DTOs/login.dto';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authServices: AuthService
    ) {}

    @Post('/signup')
    async signup(
        @Body()
        data: SignupDto
    ): Promise<{Message: String , accessToken: string}> {
        return this.authServices.signup(data)
    }

    @Post('/login') 
    async login(
        @Body()
        data: LoginDto
    ): Promise<{Message: String , accessToken: string}> {
        return await this.authServices.login(data)
    }

    @Get()
    async test() {
        return this.authServices.sample()
    }
}
