import { JwtPayload } from "jsonwebtoken";
import { IUserDocument } from "../../DB/models/user.model";

declare module "express-serve-static-core"{
    interface Request{
        user?:IUserDocument;
        decoded?:JwtPayload
    }
}