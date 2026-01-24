import { NextFunction,Request,Response } from "express";
import { ZodError, ZodType } from "zod";
import { BadRequestException } from "../Utils/response/error.response";
import * as z from 'zod'
import { Types } from 'mongoose';
type keyReqType = keyof Request;
type schemaType = Partial<Record<keyReqType,ZodType>>

export const validation = (schema:schemaType)=>{
    return(req:Request, res:Response , next:NextFunction):NextFunction=>{
        const validationErrors:Array<{key: keyReqType , issues:Array<{message:string,path:(string|number|symbol)[]}>}>=[]
        
        for(const key of Object.keys(schema) as keyReqType[]){
            if(!schema[key]) continue;

           const validationResults = schema[key].safeParse(req[key]);

            if (!validationResults.success) {
            const errors = validationResults.error as ZodError;

            validationErrors.push({
                key,
                issues: errors.issues.map( (issue)=>{
                    return{message: issue.message , path:issue.path}
                } )
            });
            }


            if(validationErrors.length>0){
                throw new BadRequestException("validation Error",{
                    cause:validationErrors
                });
            }
        }

        return next() as unknown as NextFunction
        
        
    }
}

export const generalFiels={
    username: z.
            string({error:'username is required'})
            .min(3,{error:'username must be at least 3 characterlong'})
            .max(30,{error:'username must be at most 3 characterlong'}),
    
            email:z.email({error:'invalid Email address'}),
            password:z.string(),
            confirmPassword :z.string(),
            otp: z.string().regex(/^\d{6}$/),
            file: function(mimetype: string[]) {
  return z
    .strictObject({
      fieldname: z.string(),
      originalname: z.string(),
      encoding: z.string(),
      mimetype: z.enum(mimetype),
      buffer: z.any().optional(),
      path: z.string().optional(),
      size: z.number(),
    })
    .refine(
      (data) => {
        return data.path || data.buffer;
      },
      { error: "Please provide a file" }
    );
},

id: z.string().refine(
  (data) => {
    return Types.ObjectId.isValid(data);
  },
   {error: "Invalid tag id"} 
),

}