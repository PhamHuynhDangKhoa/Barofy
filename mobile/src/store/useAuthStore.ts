import { create } from "zustand";
import { User } from "@/types/auth";
import { storageService } from "@/services/storage";
import { queryClient } from "@/libs/queryClient";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
}

export const useAuthStore = create<AuthState>(() => ({
  user: null,
  accessToken: null,
  refreshToken: null,
}));

async function setAuth(user: User, accessToken: string, refreshToken: string): Promise<void> {
  await storageService.setAuthSession(accessToken, refreshToken, user);
  useAuthStore.setState({ user, accessToken, refreshToken });
}

async function setTokens(accessToken: string, refreshToken: string): Promise<void> {
  await storageService.setTokens(accessToken, refreshToken);
  useAuthStore.setState({ accessToken, refreshToken });
}

async function logout(message?: string): Promise<void> {
  await storageService.clearAuth();
  useAuthStore.setState({ user: null, accessToken: null, refreshToken: null });
  queryClient.clear();
}

async function initAuth(): Promise<void> {
  const [accessToken, refreshToken, user] = await Promise.all([
    storageService.getAccessToken(),
    storageService.getRefreshToken(),
    storageService.getUser(),
  ]);

  if (accessToken && refreshToken && user) {
    useAuthStore.setState({ user, accessToken, refreshToken });
  } else {
    useAuthStore.setState({ user: null, accessToken: null, refreshToken: null });
  }
}

export const authActions = {
  setAuth,
  setTokens,
  logout,
  initAuth,
};
