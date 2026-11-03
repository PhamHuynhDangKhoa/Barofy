import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export interface CartSelectAllBarProps {
  availableCount: number;
  selectedCount: number;
  isDeleting?: boolean;
  onToggleSelectAll: () => void;
  onRemoveSelected: () => void;
}

export function CartSelectAllBar({
  availableCount,
  selectedCount,
  isDeleting = false,
  onToggleSelectAll,
  onRemoveSelected,
}: CartSelectAllBarProps) {
  const isAllSelected = availableCount > 0 && selectedCount === availableCount;

  return (
    <View className="mb-3 flex-row items-center justify-between px-1">
      {/* Select All Checkbox + Counter */}
      <TouchableOpacity
        onPress={onToggleSelectAll}
        disabled={isDeleting}
        activeOpacity={0.7}
        className={`flex-row items-center gap-2.5 ${isDeleting ? "opacity-50" : ""}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isAllSelected }}
        accessibilityLabel={`Select all ${availableCount} available items`}
      >
        <View
          className={`h-5 w-5 items-center justify-center rounded-full border ${
            isAllSelected ? "border-primary bg-primary" : "border-white/40 bg-transparent"
          }`}
        >
          {isAllSelected && <Ionicons name="checkmark" size={13} color="#000000" />}
        </View>
        <Text className="text-xs font-bold text-white">Select All ({availableCount})</Text>
      </TouchableOpacity>

      {/* Action: Delete Selected or Show Selected Count */}
      {selectedCount > 0 ? (
        <TouchableOpacity
          onPress={onRemoveSelected}
          disabled={isDeleting}
          activeOpacity={0.7}
          className={`flex-row items-center gap-1.5 rounded-lg border border-red-500/20 bg-red-500/10 px-2.5 py-1 ${
            isDeleting ? "opacity-60" : ""
          }`}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${selectedCount} selected items`}
        >
          {isDeleting ? (
            <ActivityIndicator
              size="small"
              color="#F87171"
              style={{ transform: [{ scale: 0.75 }] }}
            />
          ) : (
            <Ionicons name="trash-outline" size={13} color="#F87171" />
          )}
          <Text className="text-xs font-semibold text-red-400">
            {isDeleting ? "Deleting..." : `Delete (${selectedCount})`}
          </Text>
        </TouchableOpacity>
      ) : (
        <Text className="text-xs text-zinc-400">
          Selected: <Text className="font-bold text-primary">0</Text>
        </Text>
      )}
    </View>
  );
}
