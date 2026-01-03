import { Request,Response } from "express";
import { IConfirmEmailDTO, ILoginDTO, ISignupDTO } from "./auth.dto";
import { userModel } from "../../DB/models/user.model";
import { BadRequestException, ConflictdException, NotFoundException } from "../../Utils/response/error.response";
import { UserRepository } from "../../DB/repository/user.repository";
import { compareHash, generateHash } from '../../Utils/security/hash';
import { generateOtp } from "../../Utils/generateOtp";
import { emailEvent } from "../../Utils/events/email.events";
import { createLoginCredentials, generateToken } from "../../Utils/security/token";



class AuthenticationService {


    private _userModel= new UserRepository(userModel)

    constructor(){}

    signup = async (req:Request, res:Response)=>{
        const {username,email,password}:ISignupDTO= req.body

        const checkUser =  await this._userModel.findOne({
            filter:{email},
            select:"email"
        });
        
        if(checkUser) throw new ConflictdException("user already exist")

            const otp = generateOtp()

            const user = await this._userModel.createUser({
                data:[
                    {
                        username,
                        email,
                        password:await generateHash(password),
                        confirmEmailOTP:await generateHash(otp)
            
            }],
            options:{validateBeforeSave:true}
            });

            await emailEvent.emit('confirmEmail',{
                to:email,
                username,
                otp
            })

         
        return res.status(201).json({message:'user created successfully',user})
    }

    login =async (req:Request, res:Response)=>{
        const {email,password}:ILoginDTO= req.body
        const user = await this._userModel.findOne({
            filter:{email}
        })
        if(!user) throw new NotFoundException("user Not Found")

        if(!user.confirmedAt) throw new BadRequestException("verify your account")

        if(!await compareHash(password,user.password)) throw new BadRequestException("invalid password")


       const credentials = await createLoginCredentials(user)

        res.status(200).json({
            message:'user logged in successfully',
            credentials})
    }
    confirmEmail= async (req:Request,res:Response): Promise<Response> =>{
        const { email , otp }:IConfirmEmailDTO = req.body;
        const user = await this._userModel.findOne({
            filter:{
                email,
                confirmEmailOTP:{$exists:true},
                confirmedAt:{$exists:false}
            },
        })
        if(!user) throw new NotFoundException("user Not Found")
         
        if(!compareHash(otp,user?.confirmEmailOTP as string)){
            throw new BadRequestException("Invalid OTP")
        }

        //update

        await this._userModel.updateOne({
            filter:{email},
            update:{confirmAt:new Date(), $unset:{confirmEmailOTP:true}}
        })
        return res.status(200).json({message:"user confiremed successfully"})

    }
}

export default new AuthenticationService()