import { z } from "zod";

// Shipping address form validation schema matching backend AddressRequest DTO
export const addressSchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, "Label must not be blank")
    .max(50, "Label must not exceed 50 characters"),

  fullName: z
    .string()
    .trim()
    .min(1, "Full name must not be blank")
    .max(100, "Full name must not exceed 100 characters"),

  phoneNumber: z
    .string()
    .trim()
    .min(1, "Phone number must not be blank")
    .regex(
      /^\+?[0-9]{9,15}$/,
      "Phone number must be between 9 and 15 digits, optionally prefixed with '+'",
    ),

  streetAddress: z
    .string()
    .trim()
    .min(1, "Street address must not be blank")
    .max(255, "Street address must not exceed 255 characters"),

  ward: z
    .string()
    .trim()
    .min(1, "Ward must not be blank")
    .max(100, "Ward must not exceed 100 characters"),

  state: z
    .string()
    .trim()
    .min(1, "State/District must not be blank")
    .max(100, "State/District must not exceed 100 characters"),

  city: z
    .string()
    .trim()
    .min(1, "City must not be blank")
    .max(100, "City must not exceed 100 characters"),

  zipCode: z
    .string()
    .trim()
    .max(20, "Zip code must not exceed 20 characters")
    .optional()
    .or(z.literal("")),

  isDefault: z.boolean().optional(),
});

export type AddressFormValues = z.infer<typeof addressSchema>;
