import express from "express";
import { AddLink_To_DB , GetLinks_From_DB , DeleteLink_From_DB , GetRedirected } from "../controller/controller_mysql.js";
import { ViewsPath , PublicPath } from "../Express.js";

const router = express.Router();

router.get("/",(req,res)=>{
    res.sendFile("index.html",{root:PublicPath});
});

router.get("/view-links",(req,res)=>{
    res.sendFile("AllLinks_index.html",{root:ViewsPath});
});

router.post("/AddLink", AddLink_To_DB);

router.get("/GetLinks", GetLinks_From_DB);

router.post("/DeleteLink", DeleteLink_From_DB);

router.get("/:code", GetRedirected);

export {router as Router};