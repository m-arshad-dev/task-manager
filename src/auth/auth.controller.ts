import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService){}

    @Post('register')
    async register(@Body() registerDto: RegisterDto){
        return this.authService.register(registerDto.username , registerDto.email , registerDto.password);
    }

    @Post('login')
    async login(@Body() logging: LoginDto){
        const user = await this.authService.validateUser(logging.email , logging.password);
        if(!user){
            return {message: 'Invalid credentials'};
        }
        return this.authService.login(user);
    }
}
