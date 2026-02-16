import z from "zod";

export const EditWorkingHoursFormSchema = z.object({
    from: z.string().trim().nonempty(),
    to: z.string().trim().nonempty(),
    isDayOff: z.boolean()
})

export type IEditWorkingHoursForm = z.infer<typeof EditWorkingHoursFormSchema>