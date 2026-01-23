import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async register(username: string, email: string, password: string) {
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user in memory
    const user = this.usersService.create({ username, email, password: hashedPassword });

    // Return success message + user data
    return { message: 'User registered!', user };
  }

  async validateUser(email: string, password: string) {
    const user = this.usersService.findByEmail(email);

    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
