import { AlreadyExist , AddShortlink , GetUniqueCode , GetLinks , RemoveLink , CodeExists , RedirectURL} from "../model/model_mongodb.js";
import { ViewsPath } from "../Express.js";

export const AddLink_To_DB = async (req,res) => {
    const {url,shortcode} = req.body;
    if(!shortcode){
        const GeneratedShortCode = await GetUniqueCode();
        AddShortlink(url,GeneratedShortCode);
    }
    else{
        const msg = "Shortlink already exists!!";
        if(await AlreadyExist(shortcode)) res.sendStatus(409);
        else AddShortlink(url,shortcode);
    }
    res.sendStatus(200);
};

export const GetLinks_From_DB = async (req,res) => {
    const Links = await GetLinks();
    res.json({success:true, data:Links});
};

export const DeleteLink_From_DB = async (req,res) => {
    const {shortcode} = req.body;
    console.log(shortcode);
    await RemoveLink(shortcode);
    res.sendStatus(200);
}

export const GetRedirected = async (req,res) => {
    const code = req.params.code;
    if(await CodeExists(code)){
        const URL = await RedirectURL(code);
        res.redirect(URL);
    }
    else res.sendFile("404_index.html",{root:ViewsPath});
};