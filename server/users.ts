"use server"
import {db} from "@/db/drizzle"
import {usersTable} from "@/db/schema"
import { eq } from "drizzle-orm";

export async function getUsers(){
    try{
        const results = await db().select().from(usersTable);
        return results.map(u => ({ id: u.id, username: u.username, email: u.email, createdAt: u.createdAt, updatedAt: u.updatedAt }));
    }
    catch(error){
        console.error(error);
        throw error;
    }
}

export async function createUser(usertable : {username: string; email: string; password?: string} ){
    try{
        await db().insert(usersTable).values(usertable);
        return { success: true };
    }
    catch(error: any){
        console.error(error);
        // Handle unique constraint violations
        if (error?.message?.includes('unique') || error?.code === '23505') {
            return { error: "A user with this email or username already exists" }
        }
        return{error:"failed to create user"}
    }
}

export async function updateUser(id :string, usertable : {username: string; email: string}){
    try{
        await db().update(usersTable).set(usertable).where(eq(usersTable.id, id));
        return { success: true };
    }
    catch(error: any){
        console.error(error);
        // Handle unique constraint violations
        if (error?.message?.includes('unique') || error?.code === '23505') {
            return { error: "A user with this email or username already exists" }
        }
        return{error:"failed to update user"}
    }
}

export async function deleteUser(id:string){
    try{
        await db().delete(usersTable).where(eq(usersTable.id,id));
        return { success: true };
    }
    catch(error){
        console.error(error);
        return{error:"failed to delete user"}
    }
}

