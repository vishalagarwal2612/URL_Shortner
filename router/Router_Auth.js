import express from "express"; 
import { PostRegister , PostLogin , GetMe , CheckAuth , LogoutUser ,GetRegisterPage , GetLoginPage, GetProfilePage} from "../controller/controller_auth.js";

const router = express.Router();

router.get("/register",GetRegisterPage);

router.post("/register",PostRegister);

router.get("/login",GetLoginPage);

router.post("/login",PostLogin);

router.get("/me",GetMe);

router.get("/CheckAuth",CheckAuth);

router.get("/logout",LogoutUser);

router.get("/profile",GetProfilePage);

export {router as AuthRouter};