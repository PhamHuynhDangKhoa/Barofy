import React, { useCallback } from "react";
import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useSegments } from "expo-router";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import {
  GestureDetector,
  useExclusiveGestures,
  usePanGesture,
  useTapGesture,
} from "react-native-gesture-handler";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";

const BUTTON_SIZE = 48;
const EDGE_MARGIN = 14;

export function FloatingAiButton() {
  const router = useRouter();
  const segments = useSegments();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const initialX = width - BUTTON_SIZE - EDGE_MARGIN;
  const initialY = height - insets.bottom - 136;

  const translateX = useSharedValue(initialX);
  const translateY = useSharedValue(initialY);
  const startX = useSharedValue(initialX);
  const startY = useSharedValue(initialY);
  const scale = useSharedValue(1);

  const handleOpenChat = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    router.push("/ai-chat");
  }, [router]);

  const minY = insets.top + 16;
  const maxY = height - insets.bottom - 84 - BUTTON_SIZE;
  const minX = EDGE_MARGIN;
  const maxX = width - BUTTON_SIZE - EDGE_MARGIN;

  const panGesture = usePanGesture({
    minDistance: 6,
    onActivate: () => {
      startX.value = translateX.value;
      startY.value = translateY.value;
      scale.value = withSpring(1.06);
    },
    onUpdate: (event) => {
      const nextX = startX.value + event.translationX;
      const nextY = startY.value + event.translationY;

      translateX.value = Math.min(Math.max(nextX, minX), maxX);
      translateY.value = Math.min(Math.max(nextY, minY), maxY);
    },
    onDeactivate: () => {
      scale.value = withSpring(1);
      const centerX = translateX.value + BUTTON_SIZE / 2;
      const snapToLeft = centerX < width / 2;
      translateX.value = withSpring(snapToLeft ? minX : maxX, {
        damping: 18,
        stiffness: 220,
      });
    },
  });

  const tapGesture = useTapGesture({
    runOnJS: true,
    onDeactivate: handleOpenChat,
  });

  const composedGesture = useExclusiveGestures(panGesture, tapGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  const rootSegment = segments[0];
  const isHidden = !rootSegment || rootSegment === "(auth)" || rootSegment === "ai-chat";

  if (isHidden) {
    return null;
  }

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View
        style={[
          animatedStyle,
          {
            position: "absolute",
            top: 0,
            left: 0,
            width: BUTTON_SIZE,
            height: BUTTON_SIZE,
            zIndex: 50,
            shadowColor: "#000000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
            elevation: 8,
          },
        ]}
        className="items-center justify-center rounded-full border border-primary/35 bg-[#1A1A1A]"
        accessibilityRole="button"
        accessibilityLabel="Mở trợ lý Barofy AI"
      >
        <Ionicons name="sparkles" size={20} color="#1DB954" />
      </Animated.View>
    </GestureDetector>
  );
}
