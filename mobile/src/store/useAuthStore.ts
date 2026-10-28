import { create } from "zustand";
import { User } from "@/types/auth";
import { tokenService } from "@/services/token";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
}

export const useAuthStore = create<AuthState>(() => ({
  user: null,
  isAuthenticated: false,
  isInitialized: false,
}));

async function setAuth(user: User, accessToken: string, refreshToken: string): Promise<void> {
  await tokenService.setTokens(accessToken, refreshToken);
  useAuthStore.setState({ user, isAuthenticated: true });
}

async function logout(): Promise<void> {
  await tokenService.clearTokens();
  useAuthStore.setState({ user: null, isAuthenticated: false });
}

async function initAuth(): Promise<void> {
  const token = await tokenService.getAccessToken();
  useAuthStore.setState({
    isAuthenticated: Boolean(token),
    isInitialized: true,
  });
}

export const authActions = {
  setAuth,
  logout,
  initAuth,
};
