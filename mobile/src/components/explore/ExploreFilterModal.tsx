import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Pressable,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatVND } from "@/utils/format";

export interface FilterOption {
  id: string;
  label: string;
}

export const SORT_OPTIONS: FilterOption[] = [
  { id: "featured", label: "Featured Drops" },
  { id: "price_asc", label: "Price: Low to High" },
  { id: "price_desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Customer Rated" },
];

export const PRICE_PRESETS = [
  { id: "under_500k", label: "< 500k", min: 0, max: 500000 },
  { id: "500k_1m", label: "500k - 1M", min: 500000, max: 1000000 },
  { id: "1m_2m", label: "1M - 2M", min: 1000000, max: 2000000 },
  { id: "over_2m", label: "> 2M", min: 2000000, max: 0 },
];

interface ExploreFilterModalProps {
  visible: boolean;
  onClose: () => void;
  selectedSort: string;
  onSelectSort: (id: string) => void;
  minPrice: number;
  maxPrice: number;
  onPriceChange: (min: number, max: number) => void;
  onReset: () => void;
}

export function ExploreFilterModal({
  visible,
  onClose,
  selectedSort,
  onSelectSort,
  minPrice,
  maxPrice,
  onPriceChange,
  onReset,
}: ExploreFilterModalProps) {
  const handleMinChange = (text: string) => {
    const raw = text.replace(/[^0-9]/g, "");
    const parsed = raw ? parseInt(raw, 10) : 0;
    onPriceChange(parsed, maxPrice);
  };

  const handleMaxChange = (text: string) => {
    const raw = text.replace(/[^0-9]/g, "");
    const parsed = raw ? parseInt(raw, 10) : 0;
    onPriceChange(minPrice, parsed);
  };

  const getPriceRangeLabel = () => {
    if (minPrice > 0 && maxPrice > 0) {
      return `${formatVND(minPrice)} — ${formatVND(maxPrice)}`;
    }
    if (minPrice > 0) {
      return `From ${formatVND(minPrice)}`;
    }
    if (maxPrice > 0) {
      return `Under ${formatVND(maxPrice)}`;
    }
    return "All prices";
  };

  const handleApply = () => {
    Keyboard.dismiss();
    onClose();
  };

  return (
    <Modal visible={visible} transparent={true} animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <Pressable onPress={onClose} className="flex-1 justify-end bg-black/60">
          <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                Keyboard.dismiss();
              }}
              className="rounded-t-3xl border-t border-white/20 bg-surface p-5 pb-8 shadow-2xl"
            >
              {/* Sheet Grab Handle */}
              <View className="mb-4 h-1 w-10 self-center rounded-full bg-zinc-600" />

              {/* Modal Header */}
              <View className="mb-5 flex-row items-center justify-between">
                <View>
                  <Text className="text-xl font-bold tracking-tight text-white">Filter & Sort</Text>
                  <Text className="mt-0.5 text-xs font-medium text-zinc-400">
                    Refine by custom price & ranking
                  </Text>
                </View>

                <TouchableOpacity activeOpacity={0.7} onPress={onReset} className="px-2 py-1">
                  <Text className="text-xs font-bold uppercase tracking-wider text-primary">
                    Reset
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Section 1: Sort By */}
              <View className="mb-5">
                <Text className="mb-2.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Sort By
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {SORT_OPTIONS.map((opt) => {
                    const isSelected = selectedSort === opt.id;
                    return (
                      <TouchableOpacity
                        key={opt.id}
                        activeOpacity={0.8}
                        onPress={() => onSelectSort(opt.id)}
                        className={`rounded-full border px-3.5 py-2 ${
                          isSelected ? "border-primary bg-primary/15" : "bg-card border-white/15"
                        }`}
                      >
                        <Text
                          className={`text-xs ${
                            isSelected ? "font-bold text-primary" : "font-medium text-zinc-300"
                          }`}
                        >
                          {opt.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Section 2: Price Range Inputs (Number-only) */}
              <View className="mb-6">
                <View className="mb-2.5 flex-row items-center justify-between">
                  <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Price Range (₫)
                  </Text>
                  <Text className="text-xs font-extrabold text-primary">
                    {getPriceRangeLabel()}
                  </Text>
                </View>

                {/* Min & Max Input Boxes */}
                <View className="flex-row items-center gap-3">
                  {/* Min Input */}
                  <View className="bg-card flex-1 rounded-2xl border border-white/15 px-3.5 py-2.5">
                    <Text className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Min
                    </Text>
                    <View className="mt-1 flex-row items-center justify-between">
                      <TextInput
                        keyboardType="number-pad"
                        value={minPrice > 0 ? minPrice.toLocaleString("vi-VN") : ""}
                        onChangeText={handleMinChange}
                        placeholder="0"
                        placeholderTextColor="#52525B"
                        className="flex-1 p-0 text-sm font-bold text-white"
                      />
                      <Text className="ml-1 text-xs font-extrabold text-zinc-500">₫</Text>
                    </View>
                  </View>

                  <Text className="text-sm font-bold text-zinc-600">—</Text>

                  {/* Max Input */}
                  <View className="bg-card flex-1 rounded-2xl border border-white/15 px-3.5 py-2.5">
                    <Text className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Max
                    </Text>
                    <View className="mt-1 flex-row items-center justify-between">
                      <TextInput
                        keyboardType="number-pad"
                        value={maxPrice > 0 ? maxPrice.toLocaleString("vi-VN") : ""}
                        onChangeText={handleMaxChange}
                        placeholder="No limit"
                        placeholderTextColor="#52525B"
                        className="flex-1 p-0 text-sm font-bold text-white"
                      />
                      <Text className="ml-1 text-xs font-extrabold text-zinc-500">₫</Text>
                    </View>
                  </View>
                </View>

                {/* Quick Preset Chips */}
                <View className="mt-3 flex-row flex-wrap gap-2">
                  {PRICE_PRESETS.map((preset) => {
                    const isActive = minPrice === preset.min && maxPrice === preset.max;
                    return (
                      <TouchableOpacity
                        key={preset.id}
                        activeOpacity={0.7}
                        onPress={() => onPriceChange(preset.min, preset.max)}
                        className={`rounded-full border px-3 py-1.5 ${
                          isActive ? "border-primary bg-primary/20" : "border-white/10 bg-surface"
                        }`}
                      >
                        <Text
                          className={`text-xs ${
                            isActive ? "font-bold text-primary" : "font-medium text-zinc-400"
                          }`}
                        >
                          {preset.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Apply Button */}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleApply}
                className="flex-row items-center justify-center gap-2 rounded-full bg-primary py-3.5 shadow-md"
              >
                <Ionicons name="checkmark-sharp" size={18} color="#000000" />
                <Text className="text-base font-extrabold tracking-wide text-black">
                  Apply Filters
                </Text>
              </TouchableOpacity>
            </Pressable>
          </KeyboardAvoidingView>
        </Pressable>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
