"use client";

import { Loader2, Trash2 } from "lucide-react";

import { Button } from "./ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { deleteUser } from "@/server/users";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface DeleteUserButtonProps {
    userId: string;
    }

    export default function DeleteUserButton({ userId }: DeleteUserButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        try {
        setIsLoading(true);
const result = await deleteUser(userId);
        if (result.error) {
          throw new Error(result.error);
        }
        toast.success("User deleted successfully");
        setIsOpen(false);
        router.refresh();
        } catch (error) {
        console.error(error);
        toast.error("Failed to delete user");
        } finally {
        setIsLoading(false);
        }
    };

    return (
<Dialog open={isOpen} onOpenChange={setIsOpen}>
        <Button variant="ghost" onClick={() => setIsOpen(true)}>
            <Trash2 className="size-4" />
        </Button>

        <DialogContent>
            <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
            </DialogDescription>

            <Button
                disabled={isLoading}
                variant="destructive"
                onClick={handleDelete}
            >
                {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Delete"}
            </Button>
            </DialogHeader>
        </DialogContent>
        </Dialog>
    );
}