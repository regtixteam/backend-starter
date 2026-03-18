// database.service.ts
import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '@/database/schema';

// Exporting this type is handy if you ever need to pass the db instance around (like in transactions)
export type DrizzleDB = NodePgDatabase<typeof schema>;

@Injectable()
export class DatabaseService {
  constructor(
    @Inject('DATABASE_CONNECTION')
    public readonly db: DrizzleDB,
  ) {}
}
