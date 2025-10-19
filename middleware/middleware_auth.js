import { VerifyToken , RefreshingToken } from "../services/auth.services.js";

export const VerifyAuthentication = async (req,res,next) => {
    const Access_token = req.cookies.Access_token;
    const Refresh_token = req.cookies.Refresh_token;
    req.user = null;
    if(!Refresh_token){
        return next();
    }
    else if(Access_token){
        const DecodedToken = VerifyToken(Access_token);
        req.user = DecodedToken;
        return next(); 
    }
    else{
        try {
            const {NewAccessToken , NewRefreshToken} = await RefreshingToken(Refresh_token);
            const DecodedToken = VerifyToken(NewAccessToken);
            req.user = DecodedToken;
            const baseConfig = {httpOnly : true, secure : true};
            res.cookie("Access_token", NewAccessToken, {
                ...baseConfig,
                maxAge: 15 * 60 * 1000
            });
            res.cookie("Refresh_token", NewRefreshToken, {
                ...baseConfig,
                maxAge: 7 * 24 * 60 * 60 * 1000
            });
            return next();
        } catch (error) {
            console.log(error.message);
        }
    }
    return next();
};