import { NextFunction ,Request,Response} from "express";
import { IUserDocument, RoleEnum } from "../DB/models/user.model";
import { decodedToken , TokenTypeEnum } from "../Utils/security/token";
import { BadRequestException, ForbiddenException } from "../Utils/response/error.response";
import { JwtPayload } from "jsonwebtoken";


export interface IAuthRequest extends Request{
    decoded:JwtPayload,
    user:IUserDocument,
}

export const authentication =(
    tokenType:TokenTypeEnum=TokenTypeEnum.ACCESS,
    accessRoles: RoleEnum[]=[]
) =>{
    return async (req:IAuthRequest,res:Response,next:NextFunction)=>{
        if(!req.headers.authorization)
            throw new BadRequestException("Missing Authorzation Header")
    
    const {decoded,user} = await decodedToken({
        authorization:req.headers.authorization,
        tokenType
    })



    if(!accessRoles.includes(user.role)) throw new ForbiddenException(
        'you are not authorized to access this route'
    )

    req.user =user
    req.decoded= decoded
    return next()
    
    }

}