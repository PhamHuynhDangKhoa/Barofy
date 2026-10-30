import "../global.css";
import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { toastConfig } from "@/components/common/AppToast";
import { AppConfirmModal } from "@/components/common/AppConfirmModal";
import { THEME } from "@/constants/theme";
import { authActions } from "@/store/useAuthStore";

const navDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: THEME.colors.background,
    card: THEME.colors.surface,
  },
};

export default function Layout() {
  const [queryClient] = useState(() => new QueryClient());

  useEffect(() => {
    authActions.initAuth();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <ThemeProvider value={navDarkTheme}>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              animation: "slide_from_right",
              contentStyle: { backgroundColor: THEME.colors.background },
            }}
          />
          <AppConfirmModal />
          <Toast config={toastConfig} position="top" topOffset={55} />
        </ThemeProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
