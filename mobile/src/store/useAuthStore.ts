import { create } from "zustand";
import { User } from "@/types/auth";
import { getAccessToken, setTokens, clearTokens } from "@/services/token";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;

  setAuth: (user: User, accessToken: string, refreshToken: string) => Promise<void>;
  logout: () => Promise<void>;
  initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isInitialized: false,

  // Save session & tokens on successful login
  setAuth: async (user, accessToken, refreshToken) => {
    await setTokens(accessToken, refreshToken);
    set({ user, isAuthenticated: true });
  },

  // Clear session & tokens on logout
  logout: async () => {
    await clearTokens();
    set({ user: null, isAuthenticated: false });
  },

  // Restore authentication state on app launch
  initAuth: async () => {
    const token = await getAccessToken();
    set({
      isAuthenticated: Boolean(token),
      isInitialized: true,
    });
  },
}));
