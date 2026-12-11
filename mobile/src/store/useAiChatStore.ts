import { create } from "zustand";
import { AiChatMessage } from "@/types/ai";
import { getMockAiResponse } from "@/mocks/ai";

interface AiChatState {
  sessionId: string;
  messages: AiChatMessage[];
  isSending: boolean;
}

function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function generateMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const useAiChatStore = create<AiChatState>(() => ({
  sessionId: generateSessionId(),
  messages: [],
  isSending: false,
}));

async function sendMessage(rawText: string): Promise<void> {
  const content = rawText.trim();
  if (!content || useAiChatStore.getState().isSending) return;

  const userMessage: AiChatMessage = {
    id: generateMessageId("user"),
    role: "USER",
    content,
    createdAt: new Date().toISOString(),
  };

  useAiChatStore.setState((state) => ({
    messages: [...state.messages, userMessage],
    isSending: true,
  }));

  // Simulate network + LLM latency for UI preview (mock mode)
  await new Promise((resolve) => setTimeout(resolve, 750));

  const mockResponse = getMockAiResponse(content);
  const assistantMessage: AiChatMessage = {
    id: generateMessageId("ai"),
    role: "ASSISTANT",
    content: mockResponse.reply,
    suggestedProducts: mockResponse.suggestedProducts,
    suggestedOrders: mockResponse.suggestedOrders,
    createdAt: new Date().toISOString(),
  };

  useAiChatStore.setState((state) => ({
    messages: [...state.messages, assistantMessage],
    isSending: false,
  }));
}

function resetChat(): void {
  useAiChatStore.setState({
    sessionId: generateSessionId(),
    messages: [],
    isSending: false,
  });
}

export const aiChatActions = {
  sendMessage,
  resetChat,
};
