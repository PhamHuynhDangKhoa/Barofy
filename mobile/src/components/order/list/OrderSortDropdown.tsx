import React, { useState, useRef } from "react";
import { View, Text, TouchableOpacity, Modal, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OrderSortOption, ORDER_SORT_OPTIONS } from "./types";

export interface OrderSortDropdownProps {
  selectedSort: OrderSortOption;
  onSelectSort: (sort: OrderSortOption) => void;
}

export function OrderSortDropdown({ selectedSort, onSelectSort }: OrderSortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(130);
  const buttonRef = useRef<React.ElementRef<typeof View>>(null);

  const selectedItem =
    ORDER_SORT_OPTIONS.find((opt) => opt.id === selectedSort) ?? ORDER_SORT_OPTIONS[0];

  const handleOpen = () => {
    buttonRef.current?.measureInWindow((_x: number, y: number, _width: number, height: number) => {
      if (y && height) {
        setMenuTop(y + height + 6);
      }
      setIsOpen(true);
    });
  };

  const handleSelect = (sort: OrderSortOption) => {
    onSelectSort(sort);
    setIsOpen(false);
  };

  return (
    <>
      {/* Trigger button */}
      <View ref={buttonRef} collapsable={false}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleOpen}
          className="flex-row items-center gap-1.5 rounded-full border border-white/10 bg-surface px-3 py-1.5"
          accessibilityLabel={`Sort by ${selectedItem.label}`}
          accessibilityRole="button"
        >
          <Ionicons name="swap-vertical" size={13} color="#1DB954" />
          <Text className="text-xs font-semibold text-zinc-200">{selectedItem.label}</Text>
          <Ionicons name="chevron-down" size={12} color="#71717A" />
        </TouchableOpacity>
      </View>

      {/* Floating dropdown menu */}
      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable
          onPress={() => setIsOpen(false)}
          className="flex-1 bg-black/40"
          accessibilityLabel="Close sort menu"
        >
          <Pressable
            style={{ top: menuTop, right: 16 }}
            className="absolute w-48 overflow-hidden rounded-2xl border border-white/10 bg-[#202020] p-1.5 shadow-2xl"
          >
            {ORDER_SORT_OPTIONS.map((option) => {
              const isSelected = option.id === selectedSort;
              return (
                <TouchableOpacity
                  key={option.id}
                  activeOpacity={0.7}
                  onPress={() => handleSelect(option.id)}
                  className={`flex-row items-center justify-between rounded-xl px-3 py-2.5 ${
                    isSelected ? "bg-white/10" : ""
                  }`}
                >
                  <Text
                    className={`text-xs ${
                      isSelected ? "font-bold text-white" : "font-medium text-zinc-300"
                    }`}
                  >
                    {option.label}
                  </Text>
                  {isSelected && <Ionicons name="checkmark" size={15} color="#1DB954" />}
                </TouchableOpacity>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
