export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

export interface ChatSession {
  id: string;
  createdAt: string;
  messages: Message[];
}

export interface SendMessageResponse {
  reply: string;
  sessionId: string;
}
