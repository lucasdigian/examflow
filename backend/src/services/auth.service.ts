import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";
import type { RegisterInput } from "../schemas/auth.schema";


export async function registeerUser(data: RegisterInput) {
    const existingUser = await db 
        .select()
        .from(users)
        .where(eq(users.email, data.email));

    if (existingUser.length > 0) {
        throw new Error("Email already in use");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await db
        .insert(users)
        .values({
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role,
        })
        .returning({
            id: users.id,
            name: users.name,
            email: users.email,
            role: users.role,
            createdAt: users.createdAt,
            updatedAt: users.updatedAt,
        });

        return newUser;
}