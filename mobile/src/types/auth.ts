export type UserRole = "ROLE_USER" | "ROLE_ADMIN";

export interface User {
  id: string;
  email: string;
  name: string;
  imageUrl?: string | null;
  role: UserRole;
}
