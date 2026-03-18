import { pgTable, uuid, text, timestamp, index } from 'drizzle-orm/pg-core';
import { users } from './user.schema';

export const personas = pgTable(
  'personas',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    createdAt: timestamp('created_at').defaultNow(),

    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, {
        onDelete: 'cascade',
      }),

    name: text('name').notNull(),
    address: text('address'),
  },
  (table) => ({
    userIdx: index('idx_personas_user_id').on(table.userId),
  }),
);
