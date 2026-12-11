import "../global.css";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/libs/queryClient";
import Toast from "react-native-toast-message";
import { toastConfig } from "@/components/common/AppToast";
import { AppConfirmModal } from "@/components/common/AppConfirmModal";
import { FloatingAiButton } from "@/components/ai/FloatingAiButton";
import { THEME } from "@/constants/theme";
import { authActions } from "@/store/useAuthStore";
import { CONFIG_QUERY_KEY } from "@/hooks/useConfig";
import { configService } from "@/services/config";

const navDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: THEME.colors.background,
    card: THEME.colors.surface,
  },
};

export default function Layout() {
  useEffect(() => {
    authActions.initAuth();

    queryClient
      .query({
        queryKey: [...CONFIG_QUERY_KEY, "pricing"],
        queryFn: () => configService.getPricingConfig(),
        staleTime: 1000 * 60 * 60 * 24, // 24 Hours
      })
      .catch(() => {
        // Swallow errors
      });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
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
            >
              <Stack.Screen
                name="ai-chat"
                options={{
                  presentation: "transparentModal",
                  animation: "slide_from_bottom",
                  contentStyle: { backgroundColor: "transparent" },
                }}
              />
            </Stack>
            <FloatingAiButton />
            <AppConfirmModal />
            <Toast config={toastConfig} position="top" topOffset={55} />
          </ThemeProvider>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
