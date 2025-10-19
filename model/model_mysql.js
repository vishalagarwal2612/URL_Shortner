import { db } from "../config/mysql_client.js";

export const AlreadyExist = async (shortcode) => {
    const [rows] = await db.execute(`SELECT * FROM shortlinks WHERE Shortcode = ?`,[shortcode]);
    if(rows.length == 0) return false;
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

export const AddShortlink = async (url,shortcode) => {
    await db.execute(`INSERT INTO shortlinks(URL,Shortcode) values (?,?)`,[url,shortcode]);
    return ;
};

export const GetLinks = async () => {
    const [rows] = await db.execute(`SELECT * FROM shortlinks`);
    return rows;
};

export const RemoveLink = async (shortcode) => {
    await db.execute(`DELETE FROM shortlinks WHERE Shortcode = ?`,[shortcode]);
};

export const CodeExists = async (shortcode) => {
    const [rows] = await db.execute(`SELECT * FROM shortlinks WHERE Shortcode = ?`,[shortcode]);
    if(rows.length == 0) return false;
    return true;
};

export const RedirectURL = async (shortcode) => {
    const [rows] = await db.execute(`SELECT URL FROM shortlinks WHERE Shortcode = ?`,[shortcode]);
    return rows[0].URL;
}