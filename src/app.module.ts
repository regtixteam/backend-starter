import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { PersonaModule } from './modules/persona/persona.module';
import { DatabaseModule } from './infrastructure/database/module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    UsersModule,
    PersonaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
