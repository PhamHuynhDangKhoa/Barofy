import { create } from "zustand";
import { User } from "@/types/auth";
import { tokenService } from "@/services/token";
import Toast from "react-native-toast-message";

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

async function logout(message?: string): Promise<void> {
  await tokenService.clearTokens();
  useAuthStore.setState({ user: null, isAuthenticated: false });

  if (message) {
    Toast.show({
      type: "info",
      text1: "Session Expired",
      text2: message,
    });
  }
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
