import express from "express";
import path from "node:path";
import type {Express , Request ,Response , NextFunction} from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from "express-rate-limit";
import {config} from 'dotenv'
config({path:path.resolve("./config/.env.dev")})
import authRouter from './Modules/Auth/auth.controller'
import { globalErrorHandler } from "./Utils/response/error.response";
const limiter = rateLimit({
    windowMs: 15 * 60 *1000,
    limit:100,
    message:{
        status:429,
        message:"Too Many Requestes , try again later"
    }
})

 const bootstrap=()=>{
    const app:Express =express()
    const port:number = Number(process.env.PORT) || 5000

    app.use(cors(),express.json(),helmet())
    app.use(limiter)


    app.get("/",(req:Request,res:Response)=>{
        res.status(200).json({message:"welcome to socialMedia app"})
        })

    app.use("/api/v1/auth",authRouter)


    app.use(globalErrorHandler)


    app.listen(port,()=>{
        console.log(`server is running on port ${port}`)
    })
}
export default bootstrap;