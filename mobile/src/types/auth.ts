export type UserRole = "ROLE_CUSTOMER" | "ROLE_ADMIN";

export interface User {
  id: string;
  email: string;
  name: string;
  imageUrl?: string | null;
  role: UserRole;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  token: TokenResponse;
  user: User;
}

export interface RegisterResponse {
  id: string;
  email: string;
  name: string;
  imageUrl?: string | null;
  role: UserRole;
  status: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}
