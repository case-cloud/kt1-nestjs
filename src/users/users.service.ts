import { Role } from '../auth/role.enum';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../products/entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOneBy({ email });
  }

    findOne(id: number): Promise<User | null> {
    return this.usersRepository.findOneBy({ id });
  }

    async create(email: string, hashedPassword: string, name: string): Promise<User> {
    const user = this.usersRepository.create({
      email,
      password: hashedPassword,
      name,
      role: Role.User,
    });
    return this.usersRepository.save(user);
  }
}