import * as z from 'zod';
import { USER_ROLES } from '@/shared';

export const RegistrationFormSchema = z.object({
    username: z.string().trim().min(3, 'Username must be at least 3 characters long'),
    password: z.string().trim().min(6, 'The password must be at least 6 characters long.'),
    repeatPassword: z.string().optional(),
    firstName: z.string().trim().nonempty('First name must be filled in'),
    lastName: z.string().trim().nonempty('Last name must be filled in'),
    role: z.enum(USER_ROLES.map(({ value }) => value))
})
    .refine(data => data.password === data.repeatPassword, {
        message: "Passwords don't match. Please enter the same password.",
        path: ['repeatPassword']
    })

export const RegistrationSchema = RegistrationFormSchema.omit({ repeatPassword: true })

export type IRegistrationForm = z.infer<typeof RegistrationFormSchema>
export type IRegistration = z.infer<typeof RegistrationSchema>


