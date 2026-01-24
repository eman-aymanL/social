import { CreateOptions, Model } from "mongoose";
import { DatabaseRepository } from "./database.repository";
import { IUser } from "../models/user.model";
import { BadRequestException } from "../../Utils/response/error.response";

export class UserRepository extends DatabaseRepository<IUser>{
    constructor (protected override readonly model:Model<IUser>){
        super(model)
    }

     async createUser({
            data=[],
            options={}
        }:{
            data: Partial<IUser>[];
            options?: CreateOptions;
        }){
            const [user] = (await this.create({data,options})) || []
    
            if(!user) {
                throw new BadRequestException("fail to signUp")
            }
            return user;
        }
        async find({ filter }: { filter: any }) {
    return this.model.find(filter);
  }
}