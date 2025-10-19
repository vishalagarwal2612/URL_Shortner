import express from "express";
import { AddLink_To_DB , GetLinks_From_DB , DeleteLink_From_DB , GetRedirected , GetHomePage , GetLinksPage , GetEditPage , Get404Page , UpdateLink } from "../controller/controller_drizzle.js";

const router = express.Router();

router.get("/", GetHomePage);

router.get("/view-links", GetLinksPage);

router.get("/GetLinks", GetLinks_From_DB);

router.get("/PageNotFound", Get404Page);

router.post("/AddLink", AddLink_To_DB);

router.post("/DeleteLink", DeleteLink_From_DB);

router.post("/UpdateLink", UpdateLink);

router.get("/edit/:code", GetEditPage);

router.get("/:code", GetRedirected);

export {router as Router};