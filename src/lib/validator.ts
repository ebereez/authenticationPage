import * as z from 'zod'

const emailSchema = z.string().email({
        message:'Enter a valid email address'
    }).regex(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, {
        message:'Enter a valid email address'
    }).nonempty({
        message: 'Email is required'
})

const passwordSchema = z.string().min(8, {
        message: "Password must be at least 8 characters long"
    }).regex(/[A-Za-z]/, {
        message: "Password must contain at least one letter"
    }) .regex(/[0-9]/, {
        message: "Password must contain at least one number"
    }).regex(/[@$!%*?&]/, {
        message: "Password must contain at least one special character"
    }).nonempty({
        message: 'Password is required'
})

export const signUpSchema = z.object({
    username:  z.string().min(2, {
        message: 'Username must be at least 2 characters long'
    }).nonempty({
        message:'Username is required'
    }),

    email: emailSchema,

    password: passwordSchema,

    confirmPassword: z.string()

}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const signInSchema = z.object({
    email: emailSchema,
    password: passwordSchema
})

export const resetPasswordSchema = z.object({
    password: passwordSchema,
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type TSignUpFormData = z.infer<typeof signUpSchema>
export type TSignInFormData = z.infer<typeof signInSchema>
export type TResetPasswordFormData = z.infer<typeof resetPasswordSchema>