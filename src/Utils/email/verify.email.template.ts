export const template = (
    code: number,
    firstName: string,
    Subject: string
): string => `
<div style="font-family: Arial, sans-serif; color: #333;">
    <div style="max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #4CAF50;">${Subject}</h2>
        <p>Hi <strong>${firstName}</strong>,</p>
        <p>Thank you for registering. Please use the verification code below to confirm your email address:</p>
        <div style="text-align: center; margin: 20px 0;">
            <span style="font-size: 24px; font-weight: bold; background-color: #f0f0f0; padding: 10px 20px; border-radius: 5px;">
                ${code}
            </span>
        </div>
        <p>If you did not request this, please ignore this email.</p>
        <hr />
        <p style="font-size: 12px; color: #999;">
            This is an automated message, please do not reply.
        </p>
    </div>
</div>
`;
