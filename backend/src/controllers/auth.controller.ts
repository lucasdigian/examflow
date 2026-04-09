import type { Request, Response } from "express";
import { registeerUser } from "../services/auth.service";
import { registerSchema, type RegisterInput } from "../schemas/auth.schema";
import { ZodError } from "zod";

export async function register(req: Request, res: Response) {
    try {
        const data = registerSchema.parse(req.body);

        const user = await registeerUser(data);
        return res.status(201).json({
            message: "User registered successfully",
            user,
        });
    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({
                message: "Validation error",
                errors: error.flatten().fieldErrors,
            });
        }
        
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message,
            });
        }

        return res.status(500).json({
            message: "Internal server error",
        });
    }
}