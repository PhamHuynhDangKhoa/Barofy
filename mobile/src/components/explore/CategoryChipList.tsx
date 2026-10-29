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
            style={{
              backgroundColor: isSelected ? "#1DB954" : "#282828",
              borderColor: isSelected ? "#1DB954" : "rgba(255, 255, 255, 0.15)",
            }}
            className="rounded-full border px-4 py-2"
          >
            <Text
              style={{
                color: isSelected ? "#000000" : "#FFFFFF",
                fontWeight: isSelected ? "800" : "600",
              }}
              className="text-xs uppercase tracking-wider"
            >
              {cat.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
