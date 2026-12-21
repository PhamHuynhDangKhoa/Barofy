import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { RagChatResponse } from "@/types/ai";

const AI_CHAT_TIMEOUT_MS = 30000;

export const aiService = {
  async chat(sessionId: string, message: string): Promise<RagChatResponse> {
    const response = await api.post<ApiResponse<RagChatResponse>>(API_ENDPOINTS.AI.CHAT, null, {
      params: { sessionId, message },
      timeout: AI_CHAT_TIMEOUT_MS,
    });
    return response.data.data!;
  },
};
