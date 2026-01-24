import { HydratedDocument, model, models, Schema , Types} from "mongoose";



export interface IToken {
    jti:string,
    expiresin:number,
    userId:Types.ObjectId

}



export const tokenSchema = new Schema<IToken>(
    {
      jti: {
        type:String,
        required:true,
        unique:true
      },
      expiresin:{
        type:Number,
        required:true,
      },     
      userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
      }
    },
    {timestamps:true }

)



export const TokenModel = models.Token || model("Token", tokenSchema)
export type HTokenDocument = HydratedDocument<IToken>