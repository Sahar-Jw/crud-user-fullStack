import { Button } from "@/components/ui/button";
import UsersTable from "@/components/userTable";
import { UserPlus } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto p-4 md:p-24">
      <h1 className="text-2xl font-bold">Users</h1>

      <div className="flex justify-end mb-4">
        <Link href="/users/new" className="inline-flex items-center gap-2 rounded-lg border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          Add User 
          <UserPlus className="size-4" />
        </Link>
      </div>

      <UsersTable />
    </div>
  );
}

