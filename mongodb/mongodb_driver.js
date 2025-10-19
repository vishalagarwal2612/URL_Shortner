// import { MongoClient } from "mongodb";
// const client = new MongoClient("mongodb://127.0.0.1");
// await client.connect();
// const db = client.db("URL_Shortner_Links");
// const Links = db.collection("Shortlinks");
// console.log(await Links.countDocuments());

//insertOne function is used to add a single document into a collection

// Links.insertOne({name : "Vishal" , age : "19"});


//insertMany function is used to add multiple documents into a collection in one go

// Links.insertMany([
//     {name : "Vishal" , age : "19"},
//     {name : "Palak", age : "20"},
//     {name : "Vaishali", age : "23"}
// ]);


//To get all the documents of a collection

// const data = await Links.find().toArray();
// console.log(data);

//To find a particular document. Dot operator is used to get the particular attribute

// const MyLink = await Links.findOne({name : "Vishal"});
// console.log(MyLink);
// console.log(MyLink._id);
// console.log(MyLink._id.toHexString());

//Updation

// await Links.updateOne({name : "Palak"}, {$set:{name : "palkuu"}});


//Deletion

// await Links.deleteOne({name : "palkuu"});
