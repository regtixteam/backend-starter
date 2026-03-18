import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '@/database/schema';
import { ConfigService } from '@nestjs/config';

export const databaseProvider = [
  {
    provide: 'DATABASE_CONNECTION',
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const connectionString = configService.get<string>('DATABASE_URL');

      if (!connectionString) {
        throw new Error('DATABASE_URL is not defined in .env');
      }

      const pool = new Pool({
        connectionString,
        max: configService.get<number>('DB_POOL_MAX') || 20,
      });

      return drizzle(pool, { schema });
    },
  },
];
