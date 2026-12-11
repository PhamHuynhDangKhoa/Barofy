import React from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ExploreSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  placeholder?: string;
}

export function ExploreSearchBar({
  value,
  onChangeText,
  onClear,
  placeholder = "Tìm tai nghe, bàn phím, sạc nhanh...",
}: ExploreSearchBarProps) {
  return (
    <View className="flex-row items-center rounded-2xl border border-white/20 bg-surface px-3.5 py-2.5 shadow-sm">
      <Ionicons name="search-outline" size={20} color="#1DB954" />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#71717A"
        className="ml-2.5 flex-1 text-sm font-medium text-white"
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />

      {value.length > 0 ? (
        <TouchableOpacity activeOpacity={0.7} onPress={onClear} className="p-1">
          <Ionicons name="close-circle" size={18} color="#A1A1AA" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
