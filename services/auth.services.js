import { db } from "../config/drizzle.js";
import { SessionTable, ShortlinkTable, UsersTable } from "../drizzle/schema.js";
import { eq } from "drizzle-orm";
import argon2 from "argon2";
import jwt from "jsonwebtoken";

export const GetUserByEmail = async (email) => {
    const [user] = await db.select().from(UsersTable).where(eq(UsersTable.email,email));
    return user;
};

export const CreateUser = async ({email , password}) => {
    return await db.insert(UsersTable).values({email , password}).$returningId();
};

export const HashPassword = async (password) => {
    return await argon2.hash(password);
};

export const VerifyPassword = async (HashedPassword , password) => {
    return await argon2.verify(HashedPassword , password);
}

// export const GenerateToken = ({id , email}) => {
//     return jwt.sign({id , email} ,process.env.SECRET_KEY, {
//         expiresIn : "30d"
//     });
// };

export const CreateSession = async (UserId, {ip, userAgent}) => {
    const session = await db.insert(SessionTable).values({
        Userid : UserId,
        ip : ip,
        userAgent : userAgent
    }).$returningId({ id: SessionTable.id });
    return session;
};

export const CreateAccessToken = ({id, email, sessionId}) => {
    return jwt.sign({id, email, sessionId}, process.env.SECRET_KEY, {
        expiresIn : "15m"
    });
}
export const CreateRefreshToken = (sessionId) => {
    return jwt.sign({sessionId}, process.env.SECRET_KEY, {
        expiresIn : "1w"
    });
}

export const VerifyToken = (token) => {
    return jwt.verify(token ,process.env.SECRET_KEY);
};

export const GetSessionById = async (SessionId) => {
    const [session] = await db.select().from(SessionTable).where(eq(SessionTable.id,SessionId));
    return session;
};

export const GetUserBySessionId = async (UserId) => {
    const [user] = await db.select().from(UsersTable).where(eq(UsersTable.id,UserId));
    return user;
};

export const GetUserById = async (UserId) => {
    const [user] = await db.select().from(UsersTable).where(eq(UsersTable.id,UserId));
    return user;
};

export const RefreshingToken = async (RefreshToken) => {
    try {
        const DecodedToken = VerifyToken(RefreshToken);
        const CurrentSession = await GetSessionById(DecodedToken.sessionId);
        if(!CurrentSession || !CurrentSession.valid){
            throw new error("Invalid Session");
        }
        const user = await GetUserBySessionId(CurrentSession.Userid);
        if(!user) throw new error("Invalid User");
        const UserInfo = {
            id : user.id,
            email : user.email,
            isEmailValid : user.IsEmailValid,
            sessionId : CurrentSession.id
        };
        const NewAccessToken = CreateAccessToken(UserInfo);
        const NewRefreshToken = CreateRefreshToken(CurrentSession.id);
        return {NewAccessToken, NewRefreshToken};
    } catch (error) {
        console.log(error.message);
        return {NewAccessToken: null, NewRefreshToken: null};
    }
};

export const ClearUserSession = async (sessionId) => {
    return db.delete(SessionTable).where(eq(SessionTable.id, sessionId));
};

export const GetShortlinksByUserid = async (UserId) => {
    return await db.select().from(ShortlinkTable).where(eq(ShortlinkTable.Userid, UserId));
}