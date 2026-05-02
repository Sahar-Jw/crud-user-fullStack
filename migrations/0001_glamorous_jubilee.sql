ALTER TABLE "users_table" DROP CONSTRAINT "users_table_email_unique";--> statement-breakpoint
ALTER TABLE "users_table" DROP CONSTRAINT "users_table_username_unique";--> statement-breakpoint
ALTER TABLE "users_table" ALTER COLUMN "password" SET DEFAULT 'password123';