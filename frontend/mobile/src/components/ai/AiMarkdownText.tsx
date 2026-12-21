import React from "react";
import { View, Text } from "react-native";
import { MarkdownSegment, parseMarkdown } from "@/utils/markdown";

interface AiMarkdownTextProps {
  content: string;
}

function renderSegments(segments: MarkdownSegment[]) {
  return segments.map((seg, idx) =>
    seg.bold ? (
      <Text key={idx} className="font-semibold text-zinc-100">
        {seg.text}
      </Text>
    ) : (
      <Text key={idx}>{seg.text}</Text>
    ),
  );
}

export function AiMarkdownText({ content }: AiMarkdownTextProps) {
  const lines = parseMarkdown(content);

  return (
    <View className="gap-1.5">
      {lines.map((line, index) => {
        if (line.type === "blank") {
          return <View key={index} className="h-1" />;
        }

        if (line.type === "bullet") {
          const isSubBullet = line.level > 0;
          return (
            <View
              key={index}
              style={{ paddingLeft: 12 + line.level * 16 }}
              className="flex-row items-start gap-2.5"
            >
              <Text
                className={`text-[15px] leading-[22px] ${
                  isSubBullet ? "text-zinc-500" : "text-primary"
                }`}
              >
                {isSubBullet ? "◦" : "•"}
              </Text>
              <Text className="flex-1 text-[15px] leading-[22px] text-zinc-100">
                {renderSegments(line.segments)}
              </Text>
            </View>
          );
        }

        return (
          <Text key={index} className="text-[15px] leading-[22px] text-zinc-100">
            {renderSegments(line.segments)}
          </Text>
        );
      })}
    </View>
  );
}
