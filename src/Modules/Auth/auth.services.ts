import { Request,Response } from "express";
import { ILoginDTO, ISignupDTO } from "./auth.dto";

class AuthenticationService {
    constructor(){}

    signup = async (req:Request, res:Response)=>{
        const {username,email,password}:ISignupDTO= req.body
        console.log({username,email,password});
        
 
 

        return res.status(201).json({message:'Hello from signup'})
    }

    login = (req:Request, res:Response)=>{
        const {email,password}:ILoginDTO= req.body
        console.log({email,password});
        res.status(200).json({message:'Hello from login'})
    }
}

export default new AuthenticationService()