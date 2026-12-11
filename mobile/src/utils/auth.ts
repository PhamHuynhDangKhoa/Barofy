import { router } from "expo-router";
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/store/useAuthStore";

/**
 * Executes an action only if the user is authenticated.
 * If not authenticated, shows an info Toast with a link to navigate to the login screen.
 */
export function executeWithAuth(action: () => void, message: string): void {
  const user = useAuthStore.getState().user;

  if (!user) {
    Toast.show({
      type: "info",
      text1: "Yêu cầu đăng nhập",
      text2: message,
      onPress: () => router.push("/(auth)/login"),
    });
    return;
  }

  action();
}
