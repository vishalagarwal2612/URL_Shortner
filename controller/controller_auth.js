import { GetUserByEmail , CreateUser , HashPassword , VerifyPassword , CreateSession , CreateAccessToken , CreateRefreshToken , ClearUserSession , GetShortlinksByUserid , GetUserById} from "../services/auth.services.js";
import { UserRegisterSchema } from "../validator/auth_validator.js";
import jwt from "jsonwebtoken";

export const GetRegisterPage = (req, res) => {
    res.render("Reg_index.ejs", {user: req.user || null , errors : req.flash("errors")});
};

export const GetLoginPage = (req, res) => {
    res.render("Login_index.ejs", {user: req.user || null , errors : req.flash("errors")});
};

export const PostRegister = async (req,res) => {
    const {data, error} = UserRegisterSchema.safeParse(req.body);
    if(error){
        const errors = error.errors[0].message;
        req.flash("errors",errors);
        res.redirect("/register");
    }
    const {email, password} = data;
    const userExist = await GetUserByEmail(email);
    if(userExist){
        req.flash("errors", "User already exists!!");
        return res.redirect("/register");
    }
    const HashedPassword = await HashPassword(password);
    const [user] = await CreateUser ({email , password : HashedPassword});
    const session = await CreateSession(user.id, {
        ip : req.clientIp,
        userAgent : req.headers["user-agent"]
    });
    const Access_token = CreateAccessToken({
        id : user.id,
        email : email,
        sessionId : session[0].id
    });
    const Refresh_token = CreateRefreshToken(session[0].id);
    const baseConfig = {httpOnly : true, secure : true};
    res.cookie("Access_token", Access_token, {
        ...baseConfig,
        maxAge: 15 * 60 * 1000
    });
    res.cookie("Refresh_token", Refresh_token, {
        ...baseConfig,
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
    res.redirect("/");
};

export const PostLogin = async (req,res) => {
    const {data, error} = UserRegisterSchema.safeParse(req.body);
    if(error){
        const errors = error.errors[0].message;
        req.flash("errors",errors);
        res.redirect("/login");
    }
    const {email , password} = data;
    const user = await GetUserByEmail(email);
    if(!user){
        req.flash("errors", "Invalid Email or Password!!");
        return res.redirect("/login");
    }
    else if(!(await VerifyPassword(user.password , password))){
        req.flash("errors", "Invalid Email or Password!!");
        return res.redirect("/login");
    }
    const session = await CreateSession(user.id, {
        ip : req.clientIp,
        userAgent : req.headers["user-agent"]
    });
    const Access_token = CreateAccessToken({
        id : user.id,
        email : user.email,
        sessionId : session[0].id,
        isEmailValid : false
    });
    const Refresh_token = CreateRefreshToken(session[0].id);
    const baseConfig = {httpOnly : true, secure : true};
    res.cookie("Access_token", Access_token, {
        ...baseConfig,
        maxAge: 15 * 60 * 1000
    });
    res.cookie("Refresh_token", Refresh_token, {
        ...baseConfig,
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
    res.redirect("/");
}

export const GetMe = (req, res) => {
    if(!req.user) res.send("You are not Logged In!!");
    else res.send("You are Logged In!!");
};

export const CheckAuth = (req, res) => {
    if(!req.user) res.json({isLoggedIn : false});
    else res.json({isLoggedIn : true});
};

export const LogoutUser = async (req, res) => {
    await ClearUserSession(req.user.sessionId);
    res.clearCookie("Access_token");
    res.clearCookie("Refresh_token");
    res.redirect("/login");
};

export const GetProfilePage = async (req, res) => {
    if(!req.user) res.redirect("/PageNotFound");
    const user = await GetUserById(req.user.id);
    const CountShortLinks = await GetShortlinksByUserid(req.user.id);
    console.log(CountShortLinks);
    return res.render("profile_index.ejs",{
        user:{
            id : user.id,
            email : user.email, 
            links : CountShortLinks.length,
            isEmailValid : user.IsEmailValid,
            createdAt : user.createdAt
        }
    });
};