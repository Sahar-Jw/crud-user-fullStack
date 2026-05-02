import AddUserForm from "@/components/Forms/user-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewUserPage() {
  return (
    <div className="max-w-md mx-auto p-6">
      <div className="flex items-center gap-2 mb-6">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 rounded-md bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/80 h-8"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
        <h1 className="text-2xl font-bold flex-1">Add New User</h1>
      </div>
      <AddUserForm />
    </div>
  );
}

