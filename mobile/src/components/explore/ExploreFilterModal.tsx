import React, { useState } from "react";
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
import { ExploreFilters } from "./types";

export interface FilterOption {
  id: ExploreFilters["sort"];
  label: string;
}

export const SORT_OPTIONS: FilterOption[] = [
  { id: "newest", label: "Mới nhất" },
  { id: "price_asc", label: "Giá: Thấp đến Cao" },
  { id: "price_desc", label: "Giá: Cao đến Thấp" },
  { id: "rating", label: "Đánh giá cao nhất" },
];

export const PRICE_PRESETS = [
  { id: "under_500k", label: "< 500k", min: 0, max: 500000 },
  { id: "500k_1m", label: "500k - 1Tr", min: 500000, max: 1000000 },
  { id: "1m_2m", label: "1Tr - 2Tr", min: 1000000, max: 2000000 },
  { id: "over_2m", label: "> 2Tr", min: 2000000, max: 0 },
];

export interface FilterResult {
  sort: ExploreFilters["sort"];
  minPrice: number;
  maxPrice: number;
}

interface ExploreFilterModalProps {
  visible: boolean;
  onClose: () => void;
  initialSort: ExploreFilters["sort"];
  initialMinPrice: number;
  initialMaxPrice: number;
  onApply: (result: FilterResult) => void;
}

// Strip non-numeric characters and convert to integer
function parseNumberInput(text: string): number {
  const digitsOnly = text.replace(/[^0-9]/g, "");
  return digitsOnly ? parseInt(digitsOnly, 10) : 0;
}

export function ExploreFilterModal({
  visible,
  onClose,
  initialSort,
  initialMinPrice,
  initialMaxPrice,
  onApply,
}: ExploreFilterModalProps) {
  // Single consolidated draft state inside modal
  const [draft, setDraft] = useState<FilterResult>({
    sort: initialSort,
    minPrice: initialMinPrice,
    maxPrice: initialMaxPrice,
  });

  const isPriceInvalid = draft.maxPrice > 0 && draft.minPrice > draft.maxPrice;

  // Sync draft state with parent values right when the modal is shown
  const handleModalShow = () => {
    setDraft({
      sort: initialSort,
      minPrice: initialMinPrice,
      maxPrice: initialMaxPrice,
    });
  };

  const handleReset = () => {
    setDraft({
      sort: "newest",
      minPrice: 0,
      maxPrice: 0,
    });
  };

  const handleApply = () => {
    if (isPriceInvalid) return;
    Keyboard.dismiss();
    onApply(draft);
    onClose();
  };

  const getPriceRangeLabel = () => {
    if (draft.minPrice > 0 && draft.maxPrice > 0) {
      return `${formatVND(draft.minPrice)} — ${formatVND(draft.maxPrice)}`;
    }
    if (draft.minPrice > 0) {
      return `Từ ${formatVND(draft.minPrice)}`;
    }
    if (draft.maxPrice > 0) {
      return `Dưới ${formatVND(draft.maxPrice)}`;
    }
    return "Tất cả mức giá";
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
      onShow={handleModalShow}
    >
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
                  <Text className="text-xl font-bold tracking-tight text-white">Lọc & Sắp xếp</Text>
                  <Text className="mt-0.5 text-xs font-medium text-zinc-400">
                    Lọc theo khoảng giá và thứ tự hiển thị
                  </Text>
                </View>

                <TouchableOpacity activeOpacity={0.7} onPress={handleReset} className="px-2 py-1">
                  <Text className="text-xs font-bold uppercase tracking-wider text-primary">
                    Đặt lại
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Section 1: Sort By */}
              <View className="mb-5">
                <Text className="mb-2.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Sắp xếp theo
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {SORT_OPTIONS.map((opt) => {
                    const isSelected = draft.sort === opt.id;
                    return (
                      <TouchableOpacity
                        key={opt.id}
                        activeOpacity={0.8}
                        onPress={() => setDraft((prev) => ({ ...prev, sort: opt.id }))}
                        style={{
                          backgroundColor: isSelected ? "rgba(29, 185, 84, 0.15)" : "#181818",
                          borderColor: isSelected ? "#1DB954" : "rgba(255, 255, 255, 0.15)",
                        }}
                        className="rounded-full border px-3.5 py-2"
                      >
                        <Text
                          style={{ color: isSelected ? "#1DB954" : "#D4D4D8" }}
                          className="text-xs font-semibold"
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
                    Khoảng giá (₫)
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
                      Tối thiểu
                    </Text>
                    <View className="mt-1 flex-row items-center justify-between">
                      <TextInput
                        keyboardType="number-pad"
                        value={draft.minPrice > 0 ? draft.minPrice.toLocaleString("vi-VN") : ""}
                        onChangeText={(text) =>
                          setDraft((prev) => ({ ...prev, minPrice: parseNumberInput(text) }))
                        }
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
                      Tối đa
                    </Text>
                    <View className="mt-1 flex-row items-center justify-between">
                      <TextInput
                        keyboardType="number-pad"
                        value={draft.maxPrice > 0 ? draft.maxPrice.toLocaleString("vi-VN") : ""}
                        onChangeText={(text) =>
                          setDraft((prev) => ({ ...prev, maxPrice: parseNumberInput(text) }))
                        }
                        placeholder="Không giới hạn"
                        placeholderTextColor="#52525B"
                        className="flex-1 p-0 text-sm font-bold text-white"
                      />
                      <Text className="ml-1 text-xs font-extrabold text-zinc-500">₫</Text>
                    </View>
                  </View>
                </View>

                {/* Validation Error Message */}
                {isPriceInvalid ? (
                  <Text className="mt-2 text-xs font-semibold text-red-400">
                    - Giá tối thiểu không được lớn hơn giá tối đa
                  </Text>
                ) : null}

                {/* Quick Preset Chips */}
                <View className="mt-3 flex-row flex-wrap gap-2">
                  {PRICE_PRESETS.map((preset) => {
                    const isActive = draft.minPrice === preset.min && draft.maxPrice === preset.max;
                    return (
                      <TouchableOpacity
                        key={preset.id}
                        activeOpacity={0.7}
                        onPress={() =>
                          setDraft((prev) => ({
                            ...prev,
                            minPrice: preset.min,
                            maxPrice: preset.max,
                          }))
                        }
                        style={{
                          backgroundColor: isActive ? "rgba(29, 185, 84, 0.2)" : "#282828",
                          borderColor: isActive ? "#1DB954" : "rgba(255, 255, 255, 0.1)",
                        }}
                        className="rounded-full border px-3 py-1.5"
                      >
                        <Text
                          style={{ color: isActive ? "#1DB954" : "#A1A1AA" }}
                          className="text-xs font-medium"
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
                disabled={isPriceInvalid}
                style={{
                  backgroundColor: isPriceInvalid ? "#27272A" : "#1DB954",
                  opacity: isPriceInvalid ? 0.5 : 1,
                }}
                className="flex-row items-center justify-center gap-2 rounded-full py-3.5 shadow-md"
              >
                <Ionicons
                  name="checkmark-sharp"
                  size={18}
                  color={isPriceInvalid ? "#71717A" : "#000000"}
                />
                <Text
                  style={{ color: isPriceInvalid ? "#71717A" : "#000000" }}
                  className="text-base font-extrabold tracking-wide"
                >
                  Áp dụng bộ lọc
                </Text>
              </TouchableOpacity>
            </Pressable>
          </KeyboardAvoidingView>
        </Pressable>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
