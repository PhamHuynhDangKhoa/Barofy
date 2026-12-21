import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { aiService } from "@/services/ai";
import { aiChatStore, useAiChatStore } from "@/store/useAiChatStore";
import { getErrorMessage } from "@/constants/error";

function generateMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useAiChat() {
  const messages = useAiChatStore((state) => state.messages);

  const mutation = useMutation({
    mutationFn: ({ sessionId, message }: { sessionId: string; message: string }) =>
      aiService.chat(sessionId, message),
    onSuccess: (response) => {
      aiChatStore.addMessage({
        id: generateMessageId("ai"),
        role: "ASSISTANT",
        content: response.reply,
        suggestedProducts: response.suggestedProducts,
        suggestedOrders: response.suggestedOrders,
        createdAt: new Date().toISOString(),
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Không thể kết nối Barofy AI",
        text2: getErrorMessage(error),
      });
    },
  });

  const sendMessage = (rawText: string) => {
    const content = rawText.trim();
    if (!content || mutation.isPending) return;

    const sessionId = useAiChatStore.getState().sessionId;

    aiChatStore.addMessage({
      id: generateMessageId("user"),
      role: "USER",
      content,
      createdAt: new Date().toISOString(),
    });

    mutation.mutate({ sessionId, message: content });
  };

  return {
    messages,
    isSending: mutation.isPending,
    sendMessage,
    resetChat: aiChatStore.resetChat,
  };
}
