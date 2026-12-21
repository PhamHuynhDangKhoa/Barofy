import React from "react";
import { View, Text } from "react-native";
import { HeaderIconButton, HeaderIconButtonProps } from "./HeaderIconButton";

export { HeaderIconButton, HeaderIconButtonProps };

export interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  isBrand?: boolean;
  rightElement?: React.ReactNode;
}

export function ScreenHeader({
  title,
  subtitle,
  isBrand = false,
  rightElement,
}: ScreenHeaderProps) {
  return (
    <View className="px-4 pb-3 pt-2">
      <View className="flex-row items-center justify-between">
        {/* Left Column: Brand Logo or Screen Title */}
        <View className="flex-1 pr-3">
          {isBrand ? (
            <View>
              <View className="flex-row items-center">
                <Text className="text-2xl font-black tracking-widest text-white">BAROFY</Text>
                <View className="ml-1 h-2 w-2 rounded-full bg-primary" />
              </View>
              {subtitle ? (
                <Text className="mt-0.5 text-xs font-semibold text-zinc-400">{subtitle}</Text>
              ) : null}
            </View>
          ) : (
            <View>
              <Text className="text-2xl font-black tracking-tight text-white">{title}</Text>
              {subtitle ? (
                <Text className="mt-0.5 text-xs font-medium text-zinc-400">{subtitle}</Text>
              ) : null}
            </View>
          )}
        </View>

        {/* Right Column: Actions */}
        {rightElement ? <View className="flex-row items-center gap-2">{rightElement}</View> : null}
      </View>
    </View>
  );
}
