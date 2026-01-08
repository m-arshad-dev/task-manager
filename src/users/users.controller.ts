import { Controller , Get, UseGuards , Req } from '@nestjs/common';
import { JwtAtuhGuard } from 'src/auth/jwt-auth.guard';


@Controller('users')
export class UsersController {
    @UseGuards(JwtAtuhGuard)
    @Get('porfile')
    getProfile(@Req()  req: any ){
        return req.user;
    }

}
