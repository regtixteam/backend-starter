import { Module, Global } from '@nestjs/common';
import { databaseProvider } from './provider';
import { DatabaseService } from './service';
import { ConfigModule } from '@nestjs/config';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [...databaseProvider, DatabaseService],
  exports: ['DATABASE_CONNECTION', DatabaseService],
})
export class DatabaseModule {}
