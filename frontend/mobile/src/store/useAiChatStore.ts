import { create } from "zustand";
import { AiChatMessage } from "@/types/ai";

interface AiChatState {
  sessionId: string;
  messages: AiChatMessage[];
}

function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useAiChatStore = create<AiChatState>(() => ({
  sessionId: generateSessionId(),
  messages: [],
}));

function addMessage(message: AiChatMessage): void {
  useAiChatStore.setState((state) => ({
    messages: [...state.messages, message],
  }));
}

function resetChat(): void {
  useAiChatStore.setState({
    sessionId: generateSessionId(),
    messages: [],
  });
}

export const aiChatStore = {
  addMessage,
  resetChat,
};
