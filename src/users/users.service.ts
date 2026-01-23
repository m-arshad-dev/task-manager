import { Injectable, BadRequestException } from '@nestjs/common';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCounter = 1;

  create(userData: Omit<User, 'id'>): User {
    // Check if email already exists
    const existingUser = this.findByEmail(userData.email);
    if (existingUser) {
      throw new BadRequestException('Email already registered');
    }

    // Create new user
    const user: User = { id: this.idCounter++, ...userData };
    this.users.push(user);
    return user;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find(user => user.email === email);
  }
}
