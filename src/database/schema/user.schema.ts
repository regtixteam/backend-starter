import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid().defaultRandom().primaryKey(),
  email: text().unique().notNull(),
  created_at: timestamp().notNull().defaultNow(),
});
