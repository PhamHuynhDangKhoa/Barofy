import React from "react";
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
import Toast from "react-native-toast-message";
import { THEME } from "@/constants/theme";
import { BarofyNeonLogo } from "@/components/common/BarofyNeonLogo";
import { AppInput } from "@/components/common/AppInput";
import { AppButton } from "@/components/common/AppButton";
import { useLogin } from "@/hooks/useLogin";

export default function LoginScreen() {
  const router = useRouter();
  const { email, setEmail, password, setPassword, errors, isPending, onSubmit } = useLogin();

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
              error={errors.email}
            />

            <AppInput
              label="Password"
              placeholder="Enter your password"
              leftIcon="lock-closed-outline"
              isPassword
              value={password}
              onChangeText={setPassword}
              error={errors.password}
            />
          </View>

          {/* Submit Action Button */}
          <AppButton title="Log In" variant="primary" loading={isPending} onPress={onSubmit} />

          {/* Divider */}
          <View className="my-5 flex-row items-center">
            <View
              className="h-[1px] flex-1"
              style={{ backgroundColor: THEME.colors.borderLight }}
            />
            <Text className="mx-4 flex-shrink-0 text-xs font-semibold text-text-secondary">OR</Text>
            <View
              className="h-[1px] flex-1"
              style={{ backgroundColor: THEME.colors.borderLight }}
            />
          </View>

          {/* Google Login Button */}
          <AppButton
            title="Continue with Google"
            variant="outline-primary"
            leftIcon="logo-google"
            onPress={() => {
              Toast.show({
                type: "info",
                text1: "Google Sign-In",
                text2: "Google authentication will be done coming soon",
              });
            }}
          />

          {/* Switch to Register Screen */}
          <View className="mt-6 flex-row items-center justify-center">
            <Text className="text-sm text-text-secondary">{"Don't have an account? "}</Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
              <Text className="text-sm font-bold text-primary">Sign up for free</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
