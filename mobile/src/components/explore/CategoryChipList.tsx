import React from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";
import { CategorySummaryResponse } from "@/types/category";

interface CategoryChipListProps {
  categories: CategorySummaryResponse[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryChipList({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: CategoryChipListProps) {
  const allOption: CategorySummaryResponse = {
    id: "ALL",
    name: "All Drops",
    imageUrl: "",
    description: "View all streetwear drops",
  };
  const items: CategorySummaryResponse[] = [allOption, ...categories];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
      className="py-2.5"
    >
      {items.map((cat) => {
        const isSelected = selectedCategoryId === cat.id;

        return (
          <TouchableOpacity
            key={cat.id}
            activeOpacity={0.8}
            onPress={() => onSelectCategory(cat.id)}
            className={`rounded-full border px-4 py-2 transition-all ${
              isSelected ? "border-primary bg-primary shadow-sm" : "border-white/20 bg-surface"
            }`}
          >
            <Text
              className={`text-xs uppercase tracking-wider ${
                isSelected ? "font-extrabold text-black" : "font-semibold text-white"
              }`}
            >
              {cat.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
