import * as SecureStore from "expo-secure-store";
import { User } from "@/types/auth";

const ACCESS_TOKEN_KEY = "barofy_access_token";
const REFRESH_TOKEN_KEY = "barofy_refresh_token";
const USER_KEY = "barofy_user";

async function getAccessToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

async function getRefreshToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  } catch {
    return null;
  }
}

async function getUser(): Promise<User | null> {
  try {
    const json = await SecureStore.getItemAsync(USER_KEY);
    return json ? (JSON.parse(json) as User) : null;
  } catch {
    return null;
  }
}

async function setUser(user: User): Promise<void> {
  await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
}

async function setTokens(accessToken: string, refreshToken: string): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken),
  ]);
}

async function setAuthSession(
  accessToken: string,
  refreshToken: string,
  user: User,
): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken),
    SecureStore.setItemAsync(USER_KEY, JSON.stringify(user)),
  ]);
}

async function clearAuth(): Promise<void> {
  await Promise.allSettled([
    SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
    SecureStore.deleteItemAsync(USER_KEY),
  ]);
}

export const storageService = {
  getAccessToken,
  getRefreshToken,
  getUser,
  setUser,
  setTokens,
  setAuthSession,
  clearAuth,
};
