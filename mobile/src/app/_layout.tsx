import "../global.css";
import React, { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { THEME } from "@/constants/theme";
import { authActions } from "@/store/useAuthStore";

export default function Layout() {
  const [queryClient] = useState(() => new QueryClient());

  useEffect(() => {
    authActions.initAuth();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: THEME.colors.background },
          }}
        />
        <Toast />
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
