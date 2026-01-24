import {s3Client} from '@aws-sdk/client-s3'

export const s3Config=()=>{
    return new s3Client({
        region: process.env.AWS_REGION as string,
        credentials :{
            accesskeyId: process.env.AWS_ACCESS_KEY_ID as string,
            secretAccesskey:process.env.AWS.SECRET_ACCES_KEY as string
        }
    })
}