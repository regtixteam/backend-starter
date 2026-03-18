import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DatabaseService } from '@/infrastructure/database/service';
import { users } from '@/database/schema';
import { eq } from 'drizzle-orm';
import { User, UserMapper } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersRepository {
  constructor(private readonly database: DatabaseService) {}

  async findById(id: string): Promise<User | null> {
    const dbUser = await this.database.db.query.users.findFirst({
      where: eq(users.id, id),
    });

    if (!dbUser) return null;
    return UserMapper.toDomain(dbUser);
  }

  async findByEmail(email: string): Promise<User | null> {
    const dbUser = await this.database.db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (!dbUser) return null;
    return UserMapper.toDomain(dbUser);
  }

  async findAll(): Promise<User[]> {
    const dbUsers = await this.database.db
      .select({
        id: users.id,
        email: users.email,
      })
      .from(users);
    return dbUsers.map(UserMapper.toDomain);
  }

  async create(data: CreateUserDto): Promise<User> {
    try {
      const [newUser] = await this.database.db
        .insert(users)
        .values(data)
        .returning();
      return newUser;
    } catch (error) {
      // Postgres error code for unique_violation is 23505
      if (error.code === '23505') {
        console.log(error);
        throw new ConflictException('Email already in use');
      }
      throw new InternalServerErrorException('Database error');
    }
  }

  async delete(id: string): Promise<void> {
    await this.database.db.delete(users).where(eq(users.id, id));
  }
}
