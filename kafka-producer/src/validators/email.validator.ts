import z from "zod";

export const emailValidator = z
    .object({
        to: z.
            email("Invalid email address for 'to' field."),
        cc: z
            .array(z.email())
            .optional(),
        subject: z
            .string()
            .min(10, 'Subject must be at least 50 characters long.')
            .max(150, 'Subject must be at most 150 characters long.'),
        body: z
            .string()
            .min(50, 'Body must be at least 100 characters long.')
            .max(5000, 'Body must be at most 5000 characters long.'),
    })