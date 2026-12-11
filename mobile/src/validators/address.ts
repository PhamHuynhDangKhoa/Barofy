import { z } from "zod";

// Shipping address form validation schema matching backend AddressRequest DTO
export const addressSchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập nhãn địa chỉ")
    .max(50, "Nhãn địa chỉ không được vượt quá 50 ký tự"),

  fullName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập họ tên người nhận")
    .max(100, "Họ tên không được vượt quá 100 ký tự"),

  phoneNumber: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập số điện thoại")
    .regex(/^\+?[0-9]{9,15}$/, "Số điện thoại phải từ 9 đến 15 chữ số (có thể bắt đầu bằng '+')"),

  streetAddress: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập địa chỉ đường/số nhà")
    .max(255, "Địa chỉ không được vượt quá 255 ký tự"),

  ward: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập phường/xã")
    .max(100, "Phường/xã không được vượt quá 100 ký tự"),

  state: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập quận/huyện")
    .max(100, "Quận/huyện không được vượt quá 100 ký tự"),

  city: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tỉnh/thành phố")
    .max(100, "Tỉnh/thành phố không được vượt quá 100 ký tự"),

  zipCode: z
    .string()
    .trim()
    .max(20, "Mã bưu chính không được vượt quá 20 ký tự")
    .optional()
    .or(z.literal("")),

  isDefault: z.boolean().optional(),
});

export type AddressFormValues = z.infer<typeof addressSchema>;
