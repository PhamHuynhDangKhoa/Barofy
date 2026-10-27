import { z } from "zod";

// Login form validation schema
export const loginSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(1, "Password cannot be blank"),
});

// Register form validation schema
export const registerSchema = z
  .object({
    name: z.string().min(1, "Name cannot be blank"),
    email: z.email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Confirm password cannot be blank"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
