import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { THEME } from "@/constants/theme";
import { BarofyNeonLogo } from "@/components/common/BarofyNeonLogo";
import { AppInput } from "@/components/common/AppInput";
import { AppButton } from "@/components/common/AppButton";

export default function LoginScreen() {
  const router = useRouter();

  // Form input states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    Keyboard.dismiss();
    // UI placeholder - will integrate with useLogin hook
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingBottom: 64 }}
          keyboardShouldPersistTaps="handled"
          className="px-6"
        >
          {/* Neon Logo & Header with comfortable breathing space */}
          <View className="mb-8 items-center">
            <BarofyNeonLogo scale={0.7} loop loopInterval={7000} />
            <Text className="mt-6 text-3xl font-extrabold tracking-tight text-white">
              Log in to Barofy
            </Text>
            <Text className="mt-1 text-sm text-text-secondary">
              Welcome back! Please enter your details.
            </Text>
          </View>

          {/* Form Input Fields */}
          <View className="mb-6 w-full">
            <AppInput
              label="Email"
              placeholder="name@example.com"
              leftIcon="mail-outline"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />

            <AppInput
              label="Password"
              placeholder="Enter your password"
              leftIcon="lock-closed-outline"
              isPassword
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {/* Submit Action Button */}
          <AppButton title="Log In" variant="primary" onPress={handleLogin} />

          {/* Divider */}
          <View className="my-5 flex-row items-center">
            <View
              className="h-[1px] flex-1"
              style={{ backgroundColor: THEME.colors.borderLight }}
            />
            <Text className="mx-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">
              or
            </Text>
            <View
              className="h-[1px] flex-1"
              style={{ backgroundColor: THEME.colors.borderLight }}
            />
          </View>

          {/* Google Login Button (Visual dummy with Spotify neon green theme) */}
          <AppButton
            title="Continue with Google"
            variant="outline-primary"
            leftIcon="logo-google"
            onPress={() => {}}
          />

          {/* Switch to Register Screen */}
          <View className="mt-6 flex-row items-center justify-center">
            <Text className="text-sm text-text-secondary">{"Don't have an account? "}</Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/register" as any)}>
              <Text className="text-sm font-bold text-primary">Sign up for free</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
