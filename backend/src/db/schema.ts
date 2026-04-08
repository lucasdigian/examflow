import {
    pgTable,
    uuid,
    varchar,
    timestamp,
    pgEnum
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["TEACHER", "STUDENT"]);

export const users = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", {length:255}).notNull(),
    email: varchar("email", {length:255}).notNull().unique(),
    password: varchar("password", {length:255}).notNull(),
    role: userRoleEnum("role").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});