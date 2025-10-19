import { AlreadyExist , AddShortlink , GetUniqueCode , GetLinks , RemoveLink , CodeExists , RedirectURL , UpdateShortCode } from "../model/model_drizzle.js";
import { ShortnerSchema } from "../validator/shortner_validator.js";
import z from "zod";

export const GetHomePage = (req, res) => {
    if(!req.user) res.render("Login_index.ejs", {user: req.user || null , errors : req.flash("errors")});
    else res.render("index.ejs", {user: req.user || null , errors : req.flash("errors")});
};

export const GetLinksPage = (req, res) => {
    if(!req.user) res.render("Login_index.ejs", {user: req.user || null , errors : req.flash("errors")});
    else res.render("AllLinks_index.ejs", {user: req.user || null , errors : req.flash("errors")});
};

export const Get404Page = (req, res) => {
    res.render("404_index.ejs", {user: req.user || null});
}

export const AddLink_To_DB = async (req, res) => {
    const {data, error} = ShortnerSchema.safeParse(req.body);
    if(error){
        const errors = error.errors[0].message;
        req.flash("errors",errors);
        res.redirect("/");
    }
    const {URL, ShortCode} = data;
    if(!ShortCode){
        const GeneratedShortCode = await GetUniqueCode();
        await AddShortlink(URL, GeneratedShortCode, req.user.id);
    }
    else{
        if(await AlreadyExist(ShortCode)){
            req.flash("errors", "Shortcode already exists!!");
            res.redirect("/");
        }
        else await AddShortlink(URL, ShortCode, req.user.id);
    }
    res.redirect("/");
};

export const GetLinks_From_DB = async (req,res) => {
    const Links = await GetLinks(req.user.id);
    res.json({success:true, data:Links});
};

export const DeleteLink_From_DB = async (req,res) => {
    const {shortcode} = req.body;
    await RemoveLink(shortcode);
    res.redirect("/view-links");
}

export const GetRedirected = async (req,res) => {
    const code = req.params.code;
    if(await CodeExists(code)){
        const URL = await RedirectURL(code);
        res.redirect(URL);
    }
    else res.redirect("/PageNotFound");
};

export const GetEditPage = async (req, res) => {
    const code = req.params.code;
    const {data, error} = z.coerce.string().safeParse(code);
    if(error) res.redirect("/PageNotFound");
    else if(!await AlreadyExist(code)) res.redirect("/PageNotFound");
    const url = await RedirectURL(code);
    res.render("EditPage.ejs",{
        user : req.user || null,
        shortcode : code,
        url : url,
        errors : req.flash("errors")
    });
}

export const UpdateLink = async (req, res) => {
    const {URL , ShortCode, code} = req.body;
    if(await AlreadyExist(ShortCode)){
        req.flash("errors", "Shortcode already exists!!");
        res.render("EditPage.ejs",{
            user : req.user || null,
            shortcode : ShortCode,
            url : URL,
            errors : req.flash("errors")
        });
    }
    await UpdateShortCode(ShortCode, code);
    res.redirect("/view-links");
};