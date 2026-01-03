import * as z from 'zod';
import { generalFiels } from '../../Middlewares/validation.middleware';

export const loginSchema = {
    body: z.strictObject({
        email: generalFiels.email,
        password:generalFiels.password,
    })
   
}


export const confirmEmailSchema = {
    body: z.strictObject({
        email: generalFiels.email,
        otp:generalFiels.otp,
    })
   
}



export const signUpSchema = {
    body: z.strictObject({
        username: generalFiels.username,
        email: generalFiels.email,
        password:generalFiels.password,
        confirmPassword:generalFiels.confirmPassword
    })
    .superRefine((data,ctx)=>{
        if(data.password !== data.confirmPassword){
            ctx.addIssue({
                code:'custom',
                path:['confirmPassword'],
                message:'password Mismatch'
            })

            if(data.username?.split (" ").length !=2){
                ctx.addIssue({
                    code:'custom',
                path:['username'],
                message:'userName must be 2 words'
                })
            }
        }
    })
};


