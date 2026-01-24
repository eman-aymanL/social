import z from 'zod'
import { generalFiels } from '../../Middlewares/validation.middleware'
import { filevalidation } from '../../Utils/multer/cloud.multer'
import { AllowCommentsEnum, AvailabilityEnum } from '../../DB/models/post.model'

export const createPostSchema={
    body: z.strictObject({
        content: z.string().min(2).max(50000).optional(),
        attachments:z.array(generalFiels.file(filevalidation.images))
        .max(3)
        .optional(),
        allowComments:z.enum(AllowCommentsEnum).default(AllowCommentsEnum.Allow),
        availability:z.enum(AvailabilityEnum).default(AvailabilityEnum.PUBLIC),
        likes:z.array(generalFiels.id).optional(),
        tags: z.array(generalFiels.id).max(20).optional()

    }).superRefine((data,ctx)=>{
        if(!data.attachments?.length && !data.content){
            ctx.addIssue({
                code:"custom",
                path:["content"],
                message:"please provide content or attachements"
            })
        }
        if(data.tags?.length && data.tags.length !== [...new Set(data.tags)].length){
            ctx.addIssue({
                code:"custom",
                path:["tags"],
                message:"please provide unique tags"
            })
        }
    })
}