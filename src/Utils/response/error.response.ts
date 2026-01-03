import type { Request ,Response , NextFunction} from 'express'

export interface IError extends Error {
    statusCode: number
}

export class ApplicationException extends Error{
    constructor(
        message: string,
        public statusCode: number = 400,
        options?: ErrorOptions
    ){
        super(message, options)
        this.name= this.constructor.name
    }
}

export class BadRequestException extends ApplicationException{
    constructor(message:string,options?: ErrorOptions){
        super(message,400,options)
    }
}

export class NotFoundException extends ApplicationException{
    constructor(message:string,options?: ErrorOptions){
        super(message,404,options)
    }
}
export class ConflictdException extends ApplicationException{
    constructor(message:string,options?: ErrorOptions){
        super(message,409,options)
    }
}
export class UnAuthorizedException extends ApplicationException{
    constructor(message:string,options?: ErrorOptions){
        super(message,401,options)
    }
}
export class ForbiddenException extends ApplicationException{
    constructor(message:string,options?: ErrorOptions){
        super(message,403,options)
    }
}

export const globalErrorHandler =(
    (error: IError, req: Request, res: Response, next: NextFunction) => {
        res.status(error.statusCode || 500).json({
            message: error.message || "Something went wrong",
            stack: process.env.MODE ==="DEV" ?error.stack :undefined,
            cause: error.cause,
        })
    }
)