import { db } from "../config/drizzle.js";
import { ShortlinkTable } from "../drizzle/schema.js";
import { eq } from "drizzle-orm";

export const AlreadyExist = async (shortcode) => {
    const [rows] = await db.select().from(ShortlinkTable).where(eq(ShortlinkTable.ShortCode,shortcode));
    if(!rows) return false;
    return true;
};

export const GenerateCode = () => {
    let code = "";
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    for(let i = 0;i < 6; i++) code += chars[Math.floor(Math.random()*62)];
    return code;
}

export const GetUniqueCode = async () => {
    let code = GenerateCode();
    while(await AlreadyExist(code)) code = GenerateCode();
    return code;
}

export const AddShortlink = async (url, shortcode, id) => {
    return await db.insert(ShortlinkTable).values({URL : url , ShortCode : shortcode , Userid : id});
};

export const GetLinks = async (UserId) => {
    const rows = await db.select().from(ShortlinkTable).where(eq(ShortlinkTable.Userid,UserId));
    return rows;
};

export const RemoveLink = async (shortcode) => {
    return db.delete(ShortlinkTable).where(eq(ShortlinkTable.ShortCode,shortcode));
};

export const CodeExists = async (shortcode) => {
    const [rows] = await db.select().from(ShortlinkTable).where(eq(ShortlinkTable.ShortCode,shortcode));
    if(!rows) return false;
    return true;
};

export const RedirectURL = async (shortcode) => {
    const [rows] = await db.select().from(ShortlinkTable).where(eq(ShortlinkTable.ShortCode,shortcode));
    return rows.URL;
}

export const UpdateShortCode = async (ShortCode, code) => {
    return await db.update(ShortlinkTable).set({ShortCode : ShortCode}).where(eq(ShortlinkTable.ShortCode, code));
}