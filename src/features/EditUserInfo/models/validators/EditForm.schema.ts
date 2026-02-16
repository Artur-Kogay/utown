import * as z from "zod"

export const EditFormSchema = z.object({
    fullName: z.string().trim().nonempty('Full name must be filled in'),
})

export type IEdit = z.infer<typeof EditFormSchema>