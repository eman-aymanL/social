import {hash,compare} from 'bcrypt'


export const generateHash = async (palintext:string, saltRound:number=Number(process.env.SALT)):Promise<string>=>{
    return await hash (palintext, saltRound)
}


export const compareHash = async (palintext:string, hash:string):Promise<boolean>=>{
    return await compare (palintext, hash)
}