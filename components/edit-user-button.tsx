"use client";

import { Pencil } from "lucide-react";

import { Button } from "./ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import EditUserForm from "./Forms/edit-user-form";
import { type UserWithoutPassword } from "@/db/schema";

interface EditUserButtonProps {
    user: UserWithoutPassword;
}

export default function EditUserButton({ user }: EditUserButtonProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button variant="ghost" onClick={() => setIsOpen(true)}>
                <Pencil className="size-4" />
            </Button>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit User</DialogTitle>
                        <EditUserForm user={user} onSuccess={() => setIsOpen(false)} />
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </>
    );
}
