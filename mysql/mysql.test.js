import mysql from "mysql2/promise";

const db = await mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "Vishal@2612",
    database: "mysql_test_db"
});

// await db.execute(`create database mysql_test_db`);

// console.log(await db.execute(`show databases`));

// await db.execute(`
//     create table Users(
//         ID int auto_increment primary key,
//         Username varchar(100) not null,
//         Email varchar(100) not null unique
//     );
// `);

// await db.execute(`
//     insert into Users(Username,Email) values
//     ("Vishal","vishal@agarwal")
// `);

// const [rows] = await db.execute(`select * from Users`);
// console.log(rows);

// await db.execute(`insert into Users(Username,Email) values(?,?)`,
//     ["Palak","palak@shrivastava"]
// );

// const [rows] = await db.execute(`select * from Users`);
// console.log(rows);

// const values = [
//     ["Alice","alice@example"],
//     ["Bob","bob@example"],
//     ["Charlie","charlie@example"],
//     ["Vaishali","vaishali@agarwal"],
//     ["Virat","virat@kohli"]
// ];

// await db.query(`insert into Users(Username,Email)  values ?`,[values]);

// const [rows] = await db.execute(`select * from Users`);
// console.log(rows);

// await db.execute(`
//     update Users
//     set Email = "palak@agarwal"
//     where Username = "Palak"
// `);

// const [rows] = await db.execute(`select * from Users`);
// console.log(rows);

// await db.execute(`
//     delete from Users where Username = "Palak"
// `);

const [rows] = await db.execute(`select * from Users`);
console.log(rows);