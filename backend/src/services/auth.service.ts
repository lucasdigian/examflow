import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";
import type { RegisterInput } from "../schemas/auth.schema";
import { LoginInput } from "../schemas/login.schema";
import jwt from "jsonwebtoken";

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
export async function loginUser(data: LoginInput) {
    const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, data.email));

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(data.password, user.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
        { sub: user.id, role: user.role, email: user.email },
        process.env.JWT_SECRET as string,{
            expiresIn: "1d",
        }
    )

    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt, updatedAt: user.updatedAt } };
    
}