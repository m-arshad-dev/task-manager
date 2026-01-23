import { Controller , Get, UseGuards , Req } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';


@Controller('users')
export class UsersController {
    
    @UseGuards(JwtAuthGuard)
    @Get('profile')
    getProfile(@Req()  req: any ){
        return req.user;
    }

}
