import {createTransport, Transporter} from 'nodemailer'
import Mail from 'nodemailer/lib/mailer'

export const sendEmail = async (data:Mail.Options)=>{
    const transporter:Transporter = createTransport({
        service:"gmail",
        auth:
        {user:process.env.Email,
        pass: process.env.PASSWORD}
    })

    const info = await transporter.sendMail({
        ...data,
        from :`"eman Ayman<${process.env.EMAIL as string}>"`
    })

    console.log('msg sent : %s', info.messageId);
    
}