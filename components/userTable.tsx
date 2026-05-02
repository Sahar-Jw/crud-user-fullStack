import { getUsers } from "@/server/users";

import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import DeleteUserButton from "@/components/delete-user-button";
import EditUserButton from "@/components/edit-user-button";
import { type UserWithoutPassword } from "@/db/schema";

export default async function UsersTable() {
    const users = await getUsers();

    return (
        <Table>
        <TableCaption>A list users.</TableCaption>
        <TableHeader>
            <TableRow>
            <TableHead className="w-[100px]">Email</TableHead>
            <TableHead>Username</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="text-right">Actions</TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
        {users.map((user: UserWithoutPassword) => (
            <TableRow key={user.id}>
                <TableCell className="font-medium">{user.email}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.createdAt?.toISOString()}</TableCell>
                <TableCell className="text-right">
                <EditUserButton user={user}  />
                <DeleteUserButton userId={user.id} />
                </TableCell>
            </TableRow>
            ))}
        </TableBody>
        </Table>
    );
}

