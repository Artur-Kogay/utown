import * as z from "zod";

export const RecoverPasswordSchema = z.object({
    username: z.string().trim().nonempty('Username must be filled in')
})

export type IRecoverPassword = z.infer<typeof RecoverPasswordSchema>;