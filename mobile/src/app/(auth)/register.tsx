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
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "@/constants/theme";
import { BarofyNeonLogo } from "@/components/common/BarofyNeonLogo";
import { AppInput } from "@/components/common/AppInput";
import { AppButton } from "@/components/common/AppButton";
import { useRegister } from "@/hooks/useRegister";

export default function RegisterScreen() {
  const router = useRouter();

  const {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    errors,
    isPending,
    onSubmit,
  } = useRegister();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          keyboardShouldPersistTaps="handled"
          className="px-6 py-8"
        >
          {/* Top Back Navigation Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="mb-2 h-10 w-10 items-center justify-center rounded-full bg-surface"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="chevron-back" size={22} color={THEME.colors.text} />
          </TouchableOpacity>

          {/* Neon Logo & Header */}
          <View className="mb-8 items-center">
            <BarofyNeonLogo scale={0.7} loop loopInterval={7000} />
            <Text className="mt-4 text-3xl font-extrabold tracking-tight text-white">
              Create Account
            </Text>
            <Text className="mt-1 text-sm text-text-secondary">
              Sign up to explore thousands of street fashion vibes.
            </Text>
          </View>

          {/* Form Input Fields */}
          <View className="mb-6 w-full">
            <AppInput
              label="Full Name"
              placeholder="John Doe"
              leftIcon="person-outline"
              autoCapitalize="words"
              value={name}
              onChangeText={setName}
              error={errors.name}
            />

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
              placeholder="Min. 6 characters"
              leftIcon="lock-closed-outline"
              isPassword
              value={password}
              onChangeText={setPassword}
              error={errors.password}
            />

            <AppInput
              label="Confirm Password"
              placeholder="Repeat your password"
              leftIcon="shield-checkmark-outline"
              isPassword
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              error={errors.confirmPassword}
            />
          </View>

          {/* Submit Action Button */}
          <AppButton
            title="Create Account"
            variant="primary"
            loading={isPending}
            onPress={onSubmit}
          />

          {/* Switch to Login Screen */}
          <View className="mt-8 flex-row items-center justify-center">
            <Text className="text-sm text-text-secondary">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-sm font-bold text-primary">Log in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
