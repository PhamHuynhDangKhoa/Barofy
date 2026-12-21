import React, { useEffect, useCallback } from "react";
import { View } from "react-native";
import Svg, { Path, Circle, Defs, LinearGradient, Stop, G } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";

const AnimatedPath = Animated.createAnimatedComponent(Path);

// Path lengths for smooth stroke animation
const CART_LENGTH = 220;
const CONNECTOR_LENGTH = 50;
const SIGNATURE_LENGTH = 850;

interface BarofyNeonLogoProps {
  loop?: boolean;
  loopInterval?: number;
  scale?: number;
}

export const BarofyNeonLogo: React.FC<BarofyNeonLogoProps> = ({
  loop = false,
  loopInterval = 7000,
  scale = 1,
}) => {
  const cartProgress = useSharedValue(CART_LENGTH);
  const connectorProgress = useSharedValue(CONNECTOR_LENGTH);
  const signatureProgress = useSharedValue(SIGNATURE_LENGTH);
  const taglineOpacity = useSharedValue(0);

  const playAnimation = useCallback(() => {
    // Reset
    cartProgress.value = CART_LENGTH;
    connectorProgress.value = CONNECTOR_LENGTH;
    signatureProgress.value = SIGNATURE_LENGTH;
    taglineOpacity.value = 0;

    // 1. Draw Shopping Cart (450ms)
    cartProgress.value = withTiming(0, {
      duration: 450,
      easing: Easing.out(Easing.cubic),
    });

    // 2. Draw Connector Wire (starts at 350ms, duration 250ms)
    connectorProgress.value = withDelay(
      350,
      withTiming(0, {
        duration: 250,
        easing: Easing.linear,
      }),
    );

    // 3. Draw Barofy Signature (Starts at 550ms, duration 1600ms)
    signatureProgress.value = withDelay(
      550,
      withTiming(0, {
        duration: 1600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      }),
    );

    // 4. Reveal Tagline (Fade in at 1900ms)
    taglineOpacity.value = withDelay(
      1900,
      withTiming(1, {
        duration: 600,
        easing: Easing.inOut(Easing.quad),
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    playAnimation();

    if (loop) {
      const interval = setInterval(() => {
        playAnimation();
      }, loopInterval);

      return () => clearInterval(interval);
    }
  }, [loop, loopInterval, playAnimation]);

  const cartAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: cartProgress.value,
  }));

  const connectorAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: connectorProgress.value,
  }));

  const signatureAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: signatureProgress.value,
  }));

  const taglineAnimatedStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
  }));

  const baseWidth = 342;
  const baseHeight = 104;
  const width = baseWidth * scale;
  const height = baseHeight * scale;

  return (
    <View className="my-2 items-center justify-center">
      <View style={{ width, height }} className="relative items-center justify-center">
        <Svg width={width} height={height} viewBox="0 0 380 115" fill="none">
          <Defs>
            {/* Spotify Green to Bright Lime Gradient */}
            <LinearGradient id="neonGreenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor="#1DB954" stopOpacity="1" />
              <Stop offset="65%" stopColor="#1ed760" stopOpacity="1" />
              <Stop offset="100%" stopColor="#86EFAC" stopOpacity="1" />
            </LinearGradient>
          </Defs>

          {/* 🛒 1. Shopping Cart Group */}
          <G transform="translate(18, 26)">
            {/* Cart Frame Wire */}
            <AnimatedPath
              d="M 0,10 L 10,10 L 22,46 L 62,46 L 70,20 L 16,20"
              stroke="#1DB954"
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={CART_LENGTH}
              animatedProps={cartAnimatedProps}
            />

            {/* Inner Basket Grid Lines */}
            <Path
              d="M 28,24 L 33,42 M 42,24 L 45,42 M 56,24 L 57,42"
              stroke="#1DB954"
              strokeWidth={1.8}
              opacity={0.65}
              strokeLinecap="round"
            />

            {/* Left Wheel */}
            <Circle cx={26} cy={54} r={5} fill="#121212" stroke="#1ed760" strokeWidth={2.8} />
            <Circle cx={26} cy={54} r={1.6} fill="#1DB954" />

            {/* Right Wheel */}
            <Circle cx={58} cy={54} r={5} fill="#121212" stroke="#1ed760" strokeWidth={2.8} />
            <Circle cx={58} cy={54} r={1.6} fill="#1DB954" />

            {/* Neon connector wire from basket to 'B' */}
            <AnimatedPath
              d="M 70,20 Q 88,25 104,36"
              stroke="#1ed760"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeDasharray={CONNECTOR_LENGTH}
              animatedProps={connectorAnimatedProps}
            />
          </G>

          {/* ✒️ 2. Signature Script: "Barofy" */}
          <G transform="translate(100, 8)">
            {/* Soft Ambient Glow Layer */}
            <AnimatedPath
              d="M 18,72 C 12,50 18,22 28,15 C 38,10 50,16 48,32 C 45,46 32,50 24,51 C 36,51 54,48 52,65 C 50,78 30,82 14,75 
                 M 26,50 C 44,50 56,66 70,66 C 78,66 84,60 84,52 C 84,44 74,44 70,52 C 65,62 76,68 88,62 
                 C 95,58 98,48 104,48 C 110,48 114,56 114,64 
                 C 122,50 134,46 142,50 C 148,54 148,64 140,68 C 132,71 124,62 126,52 C 129,43 140,45 150,56 
                 C 156,62 162,42 165,30 C 168,16 160,20 156,42 C 152,65 150,86 154,92 C 156,95 160,94 163,85 C 168,68 174,54 182,54 
                 C 188,54 190,62 192,68 C 196,62 202,50 208,50 C 214,50 216,56 216,66 C 216,84 200,98 185,102"
              stroke="#1DB954"
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.3}
              strokeDasharray={SIGNATURE_LENGTH}
              animatedProps={signatureAnimatedProps}
            />

            {/* Foreground Crisp Laser / Neon Line */}
            <AnimatedPath
              d="M 18,72 C 12,50 18,22 28,15 C 38,10 50,16 48,32 C 45,46 32,50 24,51 C 36,51 54,48 52,65 C 50,78 30,82 14,75 
                 M 26,50 C 44,50 56,66 70,66 C 78,66 84,60 84,52 C 84,44 74,44 70,52 C 65,62 76,68 88,62 
                 C 95,58 98,48 104,48 C 110,48 114,56 114,64 
                 C 122,50 134,46 142,50 C 148,54 148,64 140,68 C 132,71 124,62 126,52 C 129,43 140,45 150,56 
                 C 156,62 162,42 165,30 C 168,16 160,20 156,42 C 152,65 150,86 154,92 C 156,95 160,94 163,85 C 168,68 174,54 182,54 
                 C 188,54 190,62 192,68 C 196,62 202,50 208,50 C 214,50 216,56 216,66 C 216,84 200,98 185,102"
              stroke="url(#neonGreenGradient)"
              strokeWidth={4.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={SIGNATURE_LENGTH}
              animatedProps={signatureAnimatedProps}
            />
          </G>
        </Svg>
      </View>

      {/* Slogan fading in */}
      <Animated.View style={taglineAnimatedStyle} className="mt-1">
        <Animated.Text className="text-center font-mono text-[11px] uppercase tracking-[4px] text-neutral-400">
          Elevate Your Style
        </Animated.Text>
      </Animated.View>
    </View>
  );
};
