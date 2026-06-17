import axios from 'axios';
import type { ChatSession, SendMessageResponse } from '../types/chat';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const chatApi = {
  async sendMessage(message: string, sessionId?: string): Promise<SendMessageResponse> {
    const response = await axios.post(`${API_URL}/chat/message`, {
      message,
      sessionId
    });
    return response.data;
  },

  async getHistory(sessionId: string): Promise<ChatSession> {
    const response = await axios.get(`${API_URL}/chat/session/${sessionId}`);
    return response.data;
  }
};
