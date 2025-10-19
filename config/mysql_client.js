import mysql from "mysql2/promise";

export const db = await mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "Vishal@2612",
    database: "URL_Shortner"
});