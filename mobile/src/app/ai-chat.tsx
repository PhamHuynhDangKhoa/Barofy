import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Pressable,
  Keyboard,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useAiChat } from "@/hooks/useAiChat";
import { AI_QUICK_PROMPTS } from "@/mocks/ai";
import { AiChatMessage } from "@/types/ai";
import { AiMarkdownText } from "@/components/ai/AiMarkdownText";
import { AiProductCarousel } from "@/components/ai/AiProductCarousel";
import { AiOrderCards } from "@/components/ai/AiOrderCards";
import { TypingIndicator } from "@/components/ai/TypingIndicator";
import { formatTime } from "@/utils/format";

export default function AiChatScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<AiChatMessage>>(null);

  const [inputText, setInputText] = useState("");
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const { messages, isSending, sendMessage, resetChat } = useAiChat();

  const scrollToBottom = () => {
    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 80);
  };

  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates.height);
      scrollToBottom();
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleClose = () => {
    Keyboard.dismiss();
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  };

  const handleSend = (preset?: string) => {
    const text = (preset ?? inputText).trim();
    if (!text || isSending) return;
    if (!preset) {
      setInputText("");
    }
    sendMessage(text);
  };

  const renderMessageItem = ({ item }: { item: AiChatMessage }) => {
    const isUser = item.role === "USER";
    const timeLabel = formatTime(item.createdAt);

    if (isUser) {
      return (
        <Animated.View entering={FadeInDown.duration(220)} className="mb-2.5 items-end">
          <View className="max-w-[80%] rounded-[20px] rounded-br-[6px] border border-primary/30 bg-[#153522] px-4 py-3">
            <Text className="text-[15px] leading-[22px] text-zinc-100">{item.content}</Text>
          </View>
          {Boolean(timeLabel) && (
            <Text className="mt-1 pr-1 text-[10px] text-zinc-500">{timeLabel}</Text>
          )}
        </Animated.View>
      );
    }

    return (
      <Animated.View entering={FadeInDown.duration(220)} className="mb-7 items-start">
        <View className="w-full rounded-[20px] rounded-bl-[6px] border border-white/10 bg-[#1A1A1A] px-4 py-3">
          <AiMarkdownText content={item.content} />
        </View>

        {item.suggestedProducts && item.suggestedProducts.length > 0 && (
          <View className="w-full">
            <AiProductCarousel products={item.suggestedProducts} />
          </View>
        )}

        {item.suggestedOrders && item.suggestedOrders.length > 0 && (
          <View className="w-full">
            <AiOrderCards orders={item.suggestedOrders} />
          </View>
        )}

        {Boolean(timeLabel) && (
          <Text className="mt-1.5 pl-1 text-[10px] text-zinc-500">{timeLabel}</Text>
        )}
      </Animated.View>
    );
  };

  const canSend = inputText.trim().length > 0 && !isSending;

  return (
    <View
      style={{ paddingTop: insets.top + 48, paddingBottom: keyboardHeight }}
      className="flex-1 justify-end bg-black/50"
    >
      {/* Dimmed Top Backdrop — tap to dismiss */}
      <Pressable
        onPress={handleClose}
        className="absolute inset-0"
        accessibilityLabel="Đóng trợ lý Barofy AI"
      />

      {/* Minimalist Bottom Sheet */}
      <View className="flex-1 overflow-hidden rounded-t-3xl bg-[#0F0F0F]">
        {/* Drag Handle */}
        <View className="items-center pt-2.5">
          <View className="h-1 w-9 rounded-full bg-zinc-700" />
        </View>

        {/* Compact Single-Row Header */}
        <View className="flex-row items-center justify-between px-4 pb-3 pt-2">
          <View className="flex-row items-center gap-2">
            <View className="h-1.5 w-1.5 rounded-full bg-primary" />
            <Text className="text-base font-semibold text-zinc-100">Barofy AI</Text>
          </View>

          <View className="flex-row items-center gap-1">
            {messages.length > 0 && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={resetChat}
                disabled={isSending}
                className="h-8 w-8 items-center justify-center rounded-full active:bg-[#242424]"
                accessibilityLabel="Cuộc trò chuyện mới"
              >
                <Ionicons name="create-outline" size={19} color="#A1A1AA" />
              </TouchableOpacity>
            )}

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleClose}
              className="h-8 w-8 items-center justify-center rounded-full active:bg-[#242424]"
              accessibilityLabel="Đóng"
            >
              <Ionicons name="close" size={20} color="#A1A1AA" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Chat Body */}
        {messages.length === 0 ? (
          <ScrollView
            className="flex-1"
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: "flex-start",
              paddingHorizontal: 16,
              paddingTop: 28,
              paddingBottom: 24,
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Welcome Heading */}
            <View className="mb-7 px-1">
              <View className="flex-row items-center gap-2">
                <Text className="text-2xl font-black tracking-widest text-zinc-100">BAROFY AI</Text>
                <View className="h-2 w-2 rounded-full bg-primary" />
              </View>
              <Text className="mt-2 text-sm leading-6 text-zinc-400">
                Chào bạn! Mình là trợ lý mua sắm của Barofy. Bạn cần tư vấn sản phẩm, tra cứu đơn
                hàng hay xem chính sách nào hôm nay?
              </Text>
            </View>

            {/* 2-Column Quick Prompt Grid */}
            <View className="flex-row flex-wrap justify-between gap-y-2.5">
              {AI_QUICK_PROMPTS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.75}
                  onPress={() => handleSend(item.prompt)}
                  className="w-[48.5%] rounded-2xl bg-[#1A1A1A] p-3.5 active:bg-[#242424]"
                >
                  <Ionicons name={item.icon} size={18} color="#1DB954" />
                  <Text className="mt-2.5 text-[13px] font-medium leading-[18px] text-zinc-200">
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        ) : (
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderMessageItem}
            contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            onContentSizeChange={scrollToBottom}
            ListFooterComponent={isSending ? <TypingIndicator /> : undefined}
          />
        )}

        {/* Rounded-Square Input Bar */}
        <View
          style={{ paddingBottom: keyboardHeight > 0 ? 20 : Math.max(insets.bottom + 16, 28) }}
          className="px-3 pt-2"
        >
          <View className="flex-row items-end rounded-2xl border border-white/10 bg-[#1A1A1A] py-1.5 pl-3.5 pr-1.5">
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Nhắn gì đó cho Barofy AI..."
              placeholderTextColor="#71717A"
              multiline
              maxLength={500}
              className="max-h-24 flex-1 py-2 text-[15px] leading-5 text-zinc-100"
            />

            <TouchableOpacity
              activeOpacity={0.8}
              disabled={!canSend}
              onPress={() => handleSend()}
              className={`ml-2 h-9 w-9 items-center justify-center rounded-xl ${
                canSend ? "bg-primary" : "bg-[#27272A]"
              }`}
              accessibilityLabel="Gửi tin nhắn"
            >
              <Ionicons name="arrow-up" size={18} color={canSend ? "#000000" : "#52525B"} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
