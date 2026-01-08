import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ){}


    async register(username:string , email: string , password: string ){
        const hashedPassowrd = await bcrypt.hash(password , 10);

        return this.usersService.create({username , email, password: hashedPassowrd});
    }


    async validateUser(email: string , password: string){
        const user = await this.usersService.findByEmail(email);

        if(user && (await bcrypt.compare(password , user.password))){
            const {password , ...result} = user;
            return result;
        }
        return null;
    }


    async login(user: any){
        const payload = {username: user.username , sub: user.id};

        return {
            access_token: this.jwtService.sign(payload),
        };
    }
}
