import fs from "fs/promises";
import path from "path";
import express from "express";
import { LinksPath } from "../Express.js";
import { ViewsPath } from "../Express.js";
const router = express.Router();
router.get("/Links", async (req, res) => {
    const data = await fs.readFile(LinksPath,"utf-8");
    const Links = JSON.parse(data || "{}");
    res.json(Links);
});
router.get("/:Code", async (req,res)=>{
    const Code = req.params.Code;
    try {
        const response = await fs.readFile(LinksPath,"utf-8");
        const Links = JSON.parse(response || "{}");
        if(Links[Code]){
            return res.redirect(Links[Code]);
        }
        else{
            res.sendFile("404_index.html",{root:ViewsPath});
        }
    } catch (error) {
        console.error(error);
        res.status(500).send("Server error");
    }
});
router.post("/AddLink", async (req,res) => {
    const {url,Shortcode} = req.body;
    const data = await fs.readFile(LinksPath,"utf-8");
    const Links = JSON.parse(data || "{}");;
    Links[Shortcode] = url;
    await fs.writeFile(LinksPath,JSON.stringify(Links),"utf-8");
    res.status(200).json({ message: "Data received successfully", received: {url,Shortcode} });
});
router.post("/DeleteLink", async (req,res) => {
    const {Shortcode} = req.body;
    const data = await fs.readFile(LinksPath,"utf-8");
    const Links = JSON.parse(data);
    delete Links[Shortcode];
    await fs.writeFile(LinksPath,JSON.stringify(Links),"utf-8");
    res.status(200).send("Deleted successfully");
});
export {router as Router};