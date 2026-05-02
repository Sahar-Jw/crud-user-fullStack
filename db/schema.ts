import { uuid } from 'drizzle-orm/pg-core';
import {  pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users_table', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull(),
  username: text('username').notNull(),
  password: text('password').notNull().default('password123'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export type User = {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: Date | null;
  updatedAt: Date | null;
};

export type UserWithoutPassword = Omit<User, 'password'>;

export type user = typeof usersTable.$inferSelect
