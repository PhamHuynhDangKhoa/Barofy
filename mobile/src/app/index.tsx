import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeIn } from "react-native-reanimated";
import { BarofyNeonLogo } from "@/components/common/BarofyNeonLogo";
import { AppButton } from "@/components/common/AppButton";

export default function Home() {
  const router = useRouter();
  const [canGetStarted, setCanGetStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCanGetStarted(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      {/* Signature Logo */}
      <BarofyNeonLogo loop={true} loopInterval={7000} />

      {/* Get Started button */}
      {canGetStarted && (
        <Animated.View entering={FadeIn.duration(600)} className="absolute bottom-12 w-full px-6">
          <AppButton title="Get Started" onPress={() => router.replace("/(auth)/login" as any)} />
        </Animated.View>
      )}
    </View>
  );
}
