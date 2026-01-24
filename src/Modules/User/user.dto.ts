import { logoutSchema } from "./user.validation";
import z from 'zod'

export type logoutDTO = z.infer<typeof logoutSchema.body>