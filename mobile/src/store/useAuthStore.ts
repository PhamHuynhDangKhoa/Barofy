import { create } from "zustand";
import { User } from "@/types/auth";
import { storageService } from "@/services/storage";
import Toast from "react-native-toast-message";

interface AuthState {
  user: User | null;
}

export const useAuthStore = create<AuthState>(() => ({
  user: null,
}));

async function setAuth(user: User, accessToken: string, refreshToken: string): Promise<void> {
  await storageService.setAuthSession(accessToken, refreshToken, user);
  useAuthStore.setState({ user });
}

async function logout(message?: string): Promise<void> {
  await storageService.clearAuth();
  useAuthStore.setState({ user: null });

  if (message) {
    Toast.show({
      type: "info",
      text1: "Session Expired",
      text2: message,
    });
  }
}

async function initAuth(): Promise<void> {
  const token = await storageService.getAccessToken();
  if (!token) {
    useAuthStore.setState({ user: null });
    return;
  }

  const user = await storageService.getUser();
  useAuthStore.setState({ user });
}

export const authActions = {
  setAuth,
  logout,
  initAuth,
};
