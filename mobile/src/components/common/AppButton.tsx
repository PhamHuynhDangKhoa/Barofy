import React from "react";
import { Text, TouchableOpacity, ActivityIndicator, TouchableOpacityProps } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "@/constants/theme";

export type ButtonVariant = "primary" | "secondary" | "outline" | "outline-primary" | "ghost";

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  className?: string;
}

export function AppButton({
  title,
  variant = "primary",
  loading = false,
  disabled = false,
  leftIcon,
  iconColor,
  className = "",
  ...props
}: AppButtonProps) {
  // Prevent clicks when action is pending or button is disabled
  const isActionDisabled = disabled || loading;

  // Resolve Spotify design token styles per variant
  const getVariantStyles = () => {
    switch (variant) {
      case "secondary":
        return {
          container: "bg-card border border-borderLight",
          text: "text-text font-bold",
          spinnerColor: THEME.colors.text,
        };
      case "outline-primary":
        return {
          container: "bg-surface/50 border border-primary",
          text: "text-primary font-bold",
          spinnerColor: THEME.colors.primary,
        };
      case "outline":
        return {
          container: "bg-transparent border border-borderLight",
          text: "text-text font-bold",
          spinnerColor: THEME.colors.text,
        };
      case "ghost":
        return {
          container: "bg-transparent",
          text: "text-text-secondary font-semibold",
          spinnerColor: THEME.colors.textSecondary,
        };
      case "primary":
      default:
        return {
          container: "bg-primary",
          text: "text-black font-extrabold",
          spinnerColor: "#000000",
        };
    }
  };

  const { container, text, spinnerColor } = getVariantStyles();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={isActionDisabled}
      className={`w-full flex-row items-center justify-center rounded-full px-6 py-3.5 ${container} ${
        isActionDisabled ? "opacity-50" : ""
      } ${className}`}
      {...props}
    >
      {/* Loading state indicator */}
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : (
        <>
          {/* Optional Left Icon */}
          {leftIcon && (
            <Ionicons
              name={leftIcon}
              size={20}
              color={
                iconColor ??
                (variant === "primary"
                  ? "#000000"
                  : variant === "outline-primary"
                    ? THEME.colors.primary
                    : THEME.colors.text)
              }
              style={{ marginRight: 8 }}
            />
          )}

          {/* Button Text */}
          <Text className={`text-center text-base tracking-wide ${text}`}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}
