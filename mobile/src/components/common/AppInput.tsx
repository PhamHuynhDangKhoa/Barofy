import React, { useState } from "react";
import { View, Text, TextInput, TextInputProps, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "@/constants/theme";

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
}

export function AppInput({ label, error, leftIcon, isPassword = false, ...props }: AppInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const getBorderColor = () => {
    if (error) return THEME.colors.error;
    if (isFocused) return THEME.colors.primary;
    return THEME.colors.borderLight;
  };

  return (
    <View className="mb-4 w-full">
      {/* Field Label */}
      {label && <Text className="mb-2 text-sm font-semibold text-text-secondary">{label}</Text>}

      {/* Input Container */}
      <View
        className="flex-row items-center rounded-xl border bg-surface px-4 py-3"
        style={{ borderColor: getBorderColor() }}
      >
        {/* Optional Left Icon */}
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={20}
            color={isFocused ? THEME.colors.primary : THEME.colors.textMuted}
            style={{ marginRight: 10 }}
          />
        )}

        {/* Native Text Input */}
        <TextInput
          className="flex-1 text-base text-white"
          style={{ color: THEME.colors.text }}
          selectionColor={THEME.colors.primary}
          placeholderTextColor={THEME.colors.textMuted}
          secureTextEntry={isPassword && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {/* Password Visibility Toggle Button */}
        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={THEME.colors.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Validation Error Message */}
      {error && (
        <View className="ml-1 mt-1.5 flex-row items-center">
          <Ionicons
            name="alert-circle"
            size={15}
            color={THEME.colors.error}
            style={{ marginRight: 5 }}
          />
          <Text className="text-sm font-semibold" style={{ color: THEME.colors.error }}>
            {error}
          </Text>
        </View>
      )}
    </View>
  );
}
