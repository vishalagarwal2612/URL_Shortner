import { DataBase } from "../config/mongodb_client.js";

const Links = DataBase.collection("Shortlinks");

export const AlreadyExist = async (shortcode) => {
    const result = await Links.findOne({ShortCode : shortcode});
    return result;
};

export const GenerateCode = () => {
    let code = "";
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    for(let i = 0;i < 6; i++) code += chars[Math.floor(Math.random()*62)];
    return code;
}

export const GetUniqueCode = async () => {
    let code = GenerateCode();
    while(await AlreadyExist(code)) code = GenerateCode();
    return code;
}

export const AddShortlink = (url,shortcode) => {
    Links.insertOne({URL : url, ShortCode : shortcode});
    return ;
};

export const GetLinks = async () => {
    return await Links.find().toArray();
};

export const RemoveLink = async (shortcode) => {
    await Links.deleteOne({ShortCode : shortcode});
};

export const CodeExists = async (shortcode) => {
    const result = await Links.findOne({ShortCode : shortcode});
    return result;
};

export const RedirectURL = async (shortcode) => {
    const result = await Links.findOne({ShortCode:shortcode});
    return result.URL;
};