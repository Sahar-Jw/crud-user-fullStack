# CRUD-User
CRUD-User is a modern, full-stack web application for User Management. It provides a simple dashboard to perform full Create, Read, Update, Delete (CRUD) operations on user data.

Perfect for demos, prototypes, or learning modern React/Next.js patterns with database integration.

## Features
- 📋 View Users: Responsive data table displaying email, username, and creation date.
- ➕ Add User: Form to create new users (username, email; optional password defaults to 'password123').
- ✏️ Edit User: Inline edit buttons for updating username/email.
- 🗑️ Delete User: Safe delete with confirmation.
- ✅ Form Validation: Zod schemas + React Hook Form.
- 🚨 Error Handling: Unique constraint checks (email/username), toast notifications (Sonner).
- 📱 Responsive UI: Mobile-friendly with shadcn/ui components.
- 🔒 Server Actions: Secure CRUD via Next.js server actions.

## Tech Stack
| Category | Technologies |
|----------|--------------|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4, shadcn/ui, clsx, class-variance-authority |
| Database | PostgreSQL (Neon serverless), Drizzle ORM 0.45 |
| Forms/Validation | React Hook Form 7, Zod 4 |
| Icons/UI | Lucide React, Sonner (toasts) |
| Utils | Drizzle Kit (migrations), ESLint 9 |
| Other | UUID, pg-core, dotenv |

## Getting Started
1. Clone & Install:
   ```bash
   git clone <your-repo>
   cd crud-user
   npm install
   ```

2. Database Setup:
   - Set `DATABASE_URL` in `.env` (e.g., Neon PostgreSQL connection string).
   - Run migrations: `npx drizzle-kit push:pg`

3. Run Development Server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. Build & Start:
   ```bash
   npm run build
   npm start
   ```

Built with ❤️ for learning modern full-stack development.

