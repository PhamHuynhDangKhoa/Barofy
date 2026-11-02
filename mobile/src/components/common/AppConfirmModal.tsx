import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, Pressable, ActivityIndicator } from "react-native";
import { confirmActions, useConfirmStore } from "@/store/useConfirmStore";

export function AppConfirmModal() {
  const config = useConfirmStore((state) => state.config);
  const [isLoading, setIsLoading] = useState(false);

  if (!config) return null;

  const {
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm,
    onCancel,
  } = config;

  const handleConfirm = async () => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      await onConfirm();
      confirmActions.close();
    } catch {
      confirmActions.close();
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (isLoading) return;
    onCancel?.();
    confirmActions.close();
  };

  return (
    <Modal
      visible={Boolean(config)}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={handleCancel}
    >
      <View className="flex-1 items-center justify-center bg-black/80 px-6">
        {/* Backdrop Tap */}
        <Pressable
          onPress={isLoading ? undefined : handleCancel}
          className="absolute inset-0"
          accessibilityLabel="Dismiss confirmation"
        />

        {/* Modal Card */}
        <View className="w-full max-w-xs rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl">
          {/* Title */}
          <Text className="text-center text-lg font-bold tracking-tight text-white">{title}</Text>

          {/* Message */}
          <Text className="mt-2 text-center text-sm leading-5 text-zinc-400">{message}</Text>

          {/* Action Buttons */}
          <View className="mt-6 flex-row items-center gap-3">
            {/* Cancel Button */}
            <TouchableOpacity
              onPress={handleCancel}
              disabled={isLoading}
              activeOpacity={0.7}
              className={`flex-1 items-center justify-center rounded-full border border-white/10 bg-white/5 py-3 ${
                isLoading ? "opacity-30" : "active:bg-white/10"
              }`}
            >
              <Text numberOfLines={1} className="text-center text-sm font-semibold text-zinc-300">
                {cancelText}
              </Text>
            </TouchableOpacity>

            {/* Confirm Button */}
            <TouchableOpacity
              onPress={handleConfirm}
              disabled={isLoading}
              activeOpacity={0.85}
              className={`flex-1 items-center justify-center rounded-full bg-primary py-3 shadow-md active:bg-primary/90 ${
                isLoading ? "opacity-60" : ""
              }`}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color="#000000" />
              ) : (
                <Text
                  numberOfLines={1}
                  className="text-center text-sm font-bold text-black"
                  style={{ includeFontPadding: false }}
                >
                  {confirmText}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
