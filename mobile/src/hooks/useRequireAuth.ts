import { useRouter } from "expo-router";
import { Alert } from "react-native";
import { useAuthStore } from "@/store/useAuthStore";

export function useRequireAuth() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  const requireAuth = (callback: () => void) => {
    if (!user) {
      Alert.alert("Login Required", "You need to sign in to perform this action.", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign In",
          onPress: () => router.push("/(auth)/login"),
        },
      ]);
      return;
    }

    callback();
  };

  return {
    requireAuth,
    isAuthenticated: Boolean(user),
    user,
  };
}
