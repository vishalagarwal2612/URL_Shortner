import express from "express";
import { AddLink_To_DB , GetLinks_From_DB , DeleteLink_From_DB , GetRedirected } from "../controller/contoller_mongodb.js";

const router = express.Router();

router.post("/AddLink", AddLink_To_DB);

router.get("/GetLinks", GetLinks_From_DB);

router.post("/DeleteLink", DeleteLink_From_DB);

router.get("/:code", GetRedirected);

export {router as Router};