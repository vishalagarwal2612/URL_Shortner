import { relations } from "drizzle-orm";
import {int, mysqlTable, varchar , timestamp, boolean, text} from "drizzle-orm/mysql-core";

export const UsersTable = mysqlTable("Users",{
    id : int().autoincrement().primaryKey(),
    email : varchar({length : 255}).notNull().unique(),
    password : varchar({length: 255}).notNull(),
    IsEmailValid : boolean("is_email_valid").default(false).notNull(),
    createdAt : timestamp("created_at").defaultNow().notNull(),
    updatedAt : timestamp("updated_at").defaultNow().onUpdateNow().notNull()
});

export const VerifyEmailTokenTable = mysqlTable("VerifyEmailTokens", {
    id: int().autoincrement().primaryKey(),
    userId: int().notNull().references(() => UsersTable.id, { onDelete: "cascade" }),
    token: varchar({ length: 8 }).notNull(),
    expiresAt: timestamp().notNull(),  // set manually in code
    createdAt: timestamp().defaultNow().notNull()
});

export const ShortlinkTable = mysqlTable("Shortlinks",{
    Userid : int().notNull().references(() => UsersTable.id),
    URL : varchar({length : 255}).notNull(),
    ShortCode : varchar({length : 255}).unique().primaryKey(),
    createdAt : timestamp("created_at").defaultNow().notNull(),
    updatedAt : timestamp("updated_at").defaultNow().onUpdateNow().notNull()
});

export const SessionTable = mysqlTable("Sessions",{
    id : int().autoincrement().primaryKey(),
    Userid : int("user_id").notNull().references(() => UsersTable.id , {onDelete : "cascade"}),
    valid : boolean().default(true).notNull(),
    userAgent : text("user_agent"),
    ip : varchar({length : 255}),
    createdAt : timestamp("created_at").defaultNow().notNull(),
    updatedAt : timestamp("updated_at").defaultNow().onUpdateNow().notNull()
});

export const UserRelaion = relations(UsersTable,({many}) => ({
    shortlink : many(ShortlinkTable),
    session : many(SessionTable)
}));

export const SessionRelation = relations(SessionTable,({one}) => ({
    user : one(UsersTable,{
        fields : [SessionTable.Userid],
        references : [UsersTable.id]
    })
}));

export const ShortlinkRelation = relations(ShortlinkTable,({one}) => ({
    user : one(UsersTable,{
        fields : [ShortlinkTable.Userid],
        references : [UsersTable.id]
    })
}));