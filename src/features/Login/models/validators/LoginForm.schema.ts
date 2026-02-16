import * as z from "zod"

export const LoginFormSchema = z.object({
    username: z.string().trim().nonempty('Username name must be filled in'),
    password: z.string().trim().nonempty('Password name must be filled in')
})

export type ILogin = z.infer<typeof LoginFormSchema>