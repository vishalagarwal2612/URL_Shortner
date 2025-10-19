//                                   EXPRESS.JS

//Express.js is a minimal and flexible web application framework for Node.js based on http module.

//It simplifies routing , middleware and handling HTTP requests in Node.js applications.

//Use npm install express@5 to install its latest version.



//Creating a server using Express :

// import express from "express";
// const app = express();
// const PORT = 3000;
// app.get("/",(req,res)=>{
//     return res.send("Hello World !!");
// });
// app.get("/about",(req,res)=>{
//     return res.send("I can pass a complete HTML code here!!");
// });
// app.listen(PORT,()=>{
//     console.log(`Listening to PORT ${PORT}`);
// });



//Environment variables are used to store configuration values like PORT Number, API Keys, DataBase URLs, or secrets outside the codebase

//You can access environment variables using process.env.variable_name
//Process is a global object available in Node.js

//Setting environment variables using command is tedious in development so we typically use a .env file to manage our environment variables

//This file is not for sharing as it contains sensitive info. For blueprint of used variables we use .env_example file for developers

//.env file has syntax as follows:
//VARIABLE1 = value1
//VARIABLE2 = value2 ......

//In latest version of Node.js we can directly include .env file using "node --env-file = .env"

//In powershell, we have can set env as : "$evn:PORT=3000;node --watch Express.js" and for checking the value of an env we can use "echo $env:PORT" and for Removing it use "Remove-Item env:\PORT" These are valid if we set env using command



// import express from "express";
// const app = express();
// const PORT = process.env.PORT;
// app.get("/",(req,res)=>{
//     return res.send("Hello World !!");
// });
// app.get("/about",(req,res)=>{
//     return res.send("I can pass a complete HTML code here!!");
// });
// app.listen(PORT,()=>{
//     console.log(`Listening to PORT ${PORT}`);
// });



//We might have many environment variables in our project and it's important to validate each one to ensure they are all present and correct

//We can either handle this manually or preferably use a validation library like Zod



// import {z} from "zod";
// const RequiredAge = z.number().min(18).max(100).int();
// const UserAge = 19;
// const ParsedAge = RequiredAge.parse(UserAge);
// console.log(ParsedAge);



//If "safeparse" is used instead of "parse" then it will return an object with data , error, success, etc"



// import express from "express";
// import {z} from "zod";
// const app = express();
// const PortSchema = z.coerce.number().min(1).max(65535).default(3000);
// const PORT = PortSchema.parse(process.env.PORT);
// app.listen(PORT,()=>{
//     console.log(`Listening to server ${PORT}`);
// });



//To host out Node.js app for free we can use render and github

//In ESModule, we can not use __filename and __dirname as they are specific for CommonJS



// import express from "express";
// const app = express();
// app.get("/",(req,res)=>{
//     console.log(import.meta.dirname); //same as __dirname
//     console.log(import.meta.url); //complete path
//     console.log(new URL(import.meta.url).pathname); //same as __filename
//     res.send("Hello World");
// });
// const PORT = 3000;
// app.listen(PORT, ()=>{
//     console.log("Listening to the server!!");
// });



// Sending static Files in Express.Js

//Static files as name mentionsare files which don't change, these can be assets like images css, html, etc

//Express has middleware "express.static('public')" for this purpose

//Files in this directory are accessible via their url . For instance, if you have an image logo.png in this folder then it can be accessed as http://localhost:3000/logo.png



// import express from "express";
// import path from "path";
// const app = express();
// app.use(express.static(path.join(import.meta.dirname, "public")));
// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });


//Snippet for sending a single file in Express.js

// import express from "express";
// import path from "path";
// let FilePath = path.join(import.meta.dirname,"public","index.html");
// FilePath = path.resolve(FilePath);
// const app = express();
// app.get("/",(req,res)=>{
//     res.sendFile("index.html",{root:path.join(import.meta.dirname,"public")});
// });
// const PORT = 3000;
// app.listen(PORT,()=>{
//     console.log("Listening to the server!!");
// });



//If we are writing "type":"module" is our package.json file then it means that we are using ESModule

//import/export are an alternative to CommonJS's require/modules.exports

//await can be used without async function in ESModule for latest versions of Node.js

//__filename and __dirname can not be used directly in ESModule

//Alternative for __filname and __dirname in ESModule:
// const __filename = import.meta.filename;
// const __dirname = import.meta.dirname;

//"req.params" return an object of dynamic url key values



// import express from "express";
// const app = express();
// app.get("/profile/:username",(req,res)=>{
//     res.send(`<h1>My Username is ${req.params.username}</h1>`);
// });
// const PORT = 3000;
// app.listen(PORT,()=>{
//     console.log("Listening to the server!!");
// });



//Query parameter are key-value pairs appended to a URL after '?',seperated by '&' . For example - /courses?search="express.js"

//They can be used by "req.query"

//Form submission in Express.js :



// import express from "express";
// import path from "path";
// const app = express();
// app.use(express.static(path.join(import.meta.dirname,"public")));
// app.get("/form",(req,res)=>{
//     console.log(req.query);
//     res.send("OK");
//     // res.redirect("/");
// });
// const PORT = 3000;
// app.listen(PORT,()=>{
//     console.log("Listening to the server!!");
// });



//By default , form submission uses "GET" method but URLs have a length limit so we prefer "POST" method for form submission

//And when we use app.get() for "GET" method we use req.query to access the form data but when we use "POST" mathod then we use app.post() and we use req.body 

//But to access the req.body data we should add a line "app.use(express.urlencoded({extended:true}));""



//Handling the 404 Page Not Found :

// import express from "express";
// import path from "path";
// const app = express();
// const PORT = 3000;
// //Write all routes
// app.get("/",(req,res)=>{
//     res.send("Hello");
// });
// app.use((req,res)=>{
//     // return res.status(404).send("Page Not Found");
//     return res.status(404).sendFile("index.html",{root:path.join(import.meta.dirname,"public")});
// });
// app.listen(PORT,()=>{
//     console.log("Listening to the server!!");
// });



// URL Shortner App using Express.js (with and without Router):

// import express from "express";
// import path from "path";
// import { Router } from "./router/UrlShortner.routes.js";
// const LinksPath = path.join(import.meta.dirname,"data","Links.json");
// const ViewsPath = path.join(import.meta.dirname,"views");
// export {LinksPath as LinksPath};
// export {ViewsPath as ViewsPath};
// const app = express();
// app.use(express.static(path.join(import.meta.dirname,"public")));
// app.use(express.static(path.join(import.meta.dirname,"views")));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(Router);


//All routes are transferred to Router file


// app.get("/Links", async (req, res) => {
//     const data = await fs.readFile(LinksPath,"utf-8");
//     const Links = JSON.parse(data || "{}");
//     res.json(Links);
// });
// app.get("/:Code", async (req,res)=>{
//     const Code = req.params.Code;
//     try {
//         const response = await fs.readFile(LinksPath,"utf-8");
//         const Links = JSON.parse(response || "{}");
//         if(Links[Code]){
//             return res.redirect(Links[Code]);
//         }
//         else{
//             res.sendFile("404_index.html",{root:path.join(import.meta.dirname,"views")});
//         }
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Server error");
//     }
// });
// app.post("/AddLink", async (req,res) => {
//     const {url,Shortcode} = req.body;
//     const data = await fs.readFile(LinksPath,"utf-8");
//     const Links = JSON.parse(data || "{}");;
//     Links[Shortcode] = url;
//     await fs.writeFile(LinksPath,JSON.stringify(Links),"utf-8");
//     res.status(200).json({ message: "Data received successfully", received: {url,Shortcode} });
// });
// app.post("/DeleteLink", async (req,res) => {
//     const {Shortcode} = req.body;
//     const data = await fs.readFile(LinksPath,"utf-8");
//     const Links = JSON.parse(data);
//     delete Links[Shortcode];
//     await fs.writeFile(LinksPath,JSON.stringify(Links),"utf-8");
//     res.status(200).send("Deleted successfully");
// });


// End of router file content



// const PORT = 3000;
// app.listen(PORT,()=>{
//     console.log("Listening to the server!!");
// });



//A router in Express.js is a tool to define modular and reuseable routes in an applicaion

//It is created using express.Router() to handle related routers together

//Routes can be defined using methods like router.get()/router.post()

//A template engine in Express.js is used to render dynamic HTML by injecting data into templates

//Popular engines like EJS, Pug, Handlebars can be integrated with Express. All engines have different syntax similar to HTML but it helps down dynamic values from express to HTML

//Use "npm install ejs" to install the EJS template engine

// import express from "express";
// const app = express();

// app.set("view engine","ejs");
// app.set("views","./views");

// app.get("/",(req,res)=>{
//     res.render("EJS_Check");
// });
// const PORT = 3000;
// app.listen(PORT,()=>{
//     console.log(`Listening to the server PORT ${PORT}`);
// });

//Escaped EJS syntax => <%= %> Used for variable's values

//Unescaped EJS syntax => <%- %> Used for raw HTML injection

//We can use <%- include('file_name') %> in EJS files for increasing reusablity . This will add the HTML content of file_name.ejs file in this file.

//MVC is a software design pattern that separates an application into three distinct layers:Model,View and Controller each with a specific responsibility.

//Model : Manages data and logic

//View : Handles user interface

//Controller : The Mediator between the Model and View

//We can have different folders for Model and Controller with specific files and use import/export for data which is to be needed in another file.

//Streams in Node.js are a way to handle continous flow of data . They enable reading or writing data chunk by chunk instead of loading the entire data into memory.

//A Buffer in Node.js is a temporary storage area for binary data . Buffers work as chunks of data . It helps to decrease memory consumption of the web server.

//There are 4 types of streams in Node.js : Writeable, Readable, Duplex and Transform

// import {createReadStream, createWriteSteam} from "fs";
// import path from "path";
// const InputPath = path.join(import.meta.dirname,"input.txt");
// const OutputPath = path.join(import.meta.dirname,"output.txt");
// const ReadableStream = createReadStream(InputPath,{encoding:"utf-8",highWaterMark:16});
// const WriteableSteam = createWriteSteam(OutputPath);
// ReadableStream.pipe(WriteableSteam);
// ReadableStream.on("error",(err)=>console.log(err));
// WriteableStream.on("error",(err)=>console.log(err));


//If we want to see how a chunk looks like then ,


// import {createReadStream, createWriteSteam} from "fs";
// import path from "path";
// const InputPath = path.join(import.meta.dirname,"input.txt");
// const OutputPath = path.join(import.meta.dirname,"output.txt");
// const ReadableStream = createReadStream(InputPath,{encoding:"utf-8",highWaterMark:16});
// const WriteableSteam = createWriteSteam(OutputPath);
// ReadableStream.on("data",(chunk)=>{
//     console.log(chunk);
//     WriteableSteam.write(chunk);
// });
// ReadableStream.on("end",()=>{
//     WriteableSteam.end();
// });


//                                     DATABASE

//A database is a structured way to store and manage data. It helps organize data for easy access, retrievals and updates. Databases store data like tables, documents or key-value pairs. They enusre data is consistent and available when needed.

//Why do we need database??

//Difference between SQL DB and NoSQL DB

//MongoDB is a NoSQL database that stores data in a flexible JSON like format called BSON (Binary JSON). It is document oriented meaning data is stored as documents in collections instead of rows and tables. MongoDB supports dynamic schemas, allowing fields to vary between documents in the same collection. MongoDB provides features like indexing, aggregation pipelines, and replication for high performance and reliability.

//A document is the basic unit of data in MongoDB which is stored in a JSON like format. Documents contain key-value pairs where each key is a field and the value is data.

// {
//    "name" : "Vishal",
//    "age" : "19",
//    "email" : "vishalagarwal2612@gamil.com" 
// }

//A collection is a group of documents in MongoDB, similar to table in relational database. Collections do not enforce a fixed schema, allowing documents to have different users.

//BSON is the binary encoded format MongoDB uses to store data. It extends JSON by adding data types like Date, Binary and Other. BSON is efficient for data storage and faster parsing compared to JSON. 

//Move to "mongodb_driver.js" file for DB content


// Modified version of URL shortner project using MVS pattern and MongoDB


// import express from "express";
// import path from "path";
// import { Router } from "./router/Router_mongodb.js";

// const app = express();

// app.use(express.json());
// app.use(express.static(path.join(import.meta.dirname,"public")));
// app.use(express.static(path.join(import.meta.dirname,"views")));
// app.use(Router);

// export const ViewsPath = path.join(import.meta.dirname,"views");

// const PORT = 3000;
// app.listen(PORT, () => {
//     console.log("Listening to the Server!!");
// });



//Mongoose is an Object Data Modeling (ODM) library for MongoDB and Nodejs. It provides the higher level abstraction over the native MongoDB driver allowing developers to define schemas and interact with MongoDB using objects. Mongoose allows you to define models based on schemas which represent the structure of document in a MongoDB collection. It provides built-in methods for CRUD. Mongoose also supports Middlewares(also called hooks).

//Go to "mongoose.test.js" for more...

//MySQL is a widely used open source relational database management system (RDBMS). It stores data in tables with rows representing individual records and columns representing data attributes. MySQL uses Structured Query Language(SQL) for managing and manipulating data. It is cross platform.



import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import session from "express-session";
import flash from "connect-flash";
import requestIP from "request-ip";

import { AuthRouter } from "./router/Router_Auth.js";
import { Router } from "./router/Router_drizzle.js";
import { VerifyAuthentication } from "./middleware/middleware_auth.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(import.meta.dirname,"assets")));
app.use(express.static(path.join(import.meta.dirname,"views")));
app.use(cookieParser());

app.use(session({secret : "my-secret", resave : true, saveUninitialized : false}));
app.use(flash());
app.use(requestIP.mw());
app.use(VerifyAuthentication);
app.use(AuthRouter);
app.use(Router);


export const ViewsPath = path.join(import.meta.dirname,"views");
export const PublicPath = path.join(import.meta.dirname,"public");

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log("Listening to the Server!!");
});


//Cookies are small pieces of data stored in the user's browser by the server and sent with each subsequent request. Server can set cookies and then the browser will store the cookies client-side. Cookies can be automatically sent by browser in each request which server can get when it wants. 

//Cookies are used to: Track user session , Store user preferences , Track user behaviour accross sessions 

//Authentication - Showing your passport and ticket at the entry gate (Who are you??)

//Authorization - Being allowed to enter only the boarding area, not the pilot's cabin (What can you do??)

//Session authentication vs JSON Web Token (JWT) authentication

