import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ToastConfig, ToastConfigParams } from "react-native-toast-message";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "@/constants/theme";

interface CustomToastViewProps {
  type: "success" | "error" | "info";
  text1?: string;
  text2?: string;
  onPress?: () => void;
}

function CustomToastView({ type, text1, text2, onPress }: CustomToastViewProps) {
  const isSuccess = type === "success";
  const isError = type === "error";

  const accentColor: string = isSuccess
    ? THEME.colors.primary
    : isError
      ? THEME.colors.error
      : THEME.colors.info;

  const iconName: keyof typeof Ionicons.glyphMap = isSuccess
    ? "checkmark-circle"
    : isError
      ? "alert-circle"
      : "information-circle";

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      className="border-borderLight mx-4 w-[92%] flex-row items-center rounded-2xl border bg-surface px-4 py-3.5 shadow-2xl"
      style={{
        borderLeftColor: accentColor,
        borderLeftWidth: 4,
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.45,
        shadowRadius: 12,
        elevation: 10,
      }}
    >
      <View
        className="mr-3 h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: `${accentColor}1A` }}
      >
        <Ionicons name={iconName} size={24} color={accentColor} />
      </View>

      <View className="flex-1 pr-2">
        {text1 ? (
          <Text className="text-sm font-bold tracking-wide text-white" numberOfLines={1}>
            {text1}
          </Text>
        ) : null}
        {text2 ? (
          <Text
            className="mt-0.5 text-xs font-medium leading-4 text-text-secondary"
            numberOfLines={2}
          >
            {text2}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

export const toastConfig: ToastConfig = {
  success: (props: ToastConfigParams<unknown>) => (
    <CustomToastView
      type="success"
      text1={props.text1}
      text2={props.text2}
      onPress={props.onPress}
    />
  ),
  error: (props: ToastConfigParams<unknown>) => (
    <CustomToastView type="error" text1={props.text1} text2={props.text2} onPress={props.onPress} />
  ),
  info: (props: ToastConfigParams<unknown>) => (
    <CustomToastView type="info" text1={props.text1} text2={props.text2} onPress={props.onPress} />
  ),
};
