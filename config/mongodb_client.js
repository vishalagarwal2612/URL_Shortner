import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1");

await client.connect();

export const DataBase = client.db("URL_Shortner_Links");


