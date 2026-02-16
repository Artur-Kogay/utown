import * as z from "zod"

export const UpdatePasswordFormSchema = z.object({
    oldPassword: z.string().trim().nonempty('Current password must be filled in'),
    newPassword: z.string().trim().nonempty('New password must be filled in'),
    confirmPassword: z.string().optional()
}).refine(data => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match. Please enter the same password.",
    path: ['confirmPassword']
})

export type IUpdate = z.infer<typeof UpdatePasswordFormSchema>