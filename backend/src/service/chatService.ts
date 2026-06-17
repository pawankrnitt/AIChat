import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PROMPT } from '../constant/promptConstant';
import { ChatRepo } from '../repo/chatRepo';
import { SenderEnum } from '../enum/senderEnum';
import dotenv from 'dotenv';
dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

export class ChatService {
  static async generateReply(sessionId: string, userMessage: string): Promise<{ reply: string, sessionId: string }> {
    let conversationId = sessionId;

    if (!conversationId) {
      const newConversation = await ChatRepo.createConversation();
      conversationId = newConversation.id;
    } else {
      const exists = await ChatRepo.getConversation(conversationId);
      if (!exists) {
        const newConversation = await ChatRepo.createConversation();
        conversationId = newConversation.id;
      }
    }

    await ChatRepo.saveMessage(conversationId, userMessage, SenderEnum.USER);
    const conversation = await ChatRepo.getConversation(conversationId);

    const contents: any[] = [];

    if (conversation && conversation.messages) {
      const recentMessages = conversation.messages.slice(-10);
      recentMessages.forEach(msg => {
        contents.push({
          role: msg.sender === SenderEnum.AI ? 'model' : 'user',
          parts: [{ text: msg.text }]
        });
      });
    }

    let reply = "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.";

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          maxOutputTokens: 150
        }
      });

      reply = response.text || reply;
    } catch (error: any) {
      console.error("LLM Error:", error);
      
      if (error?.message?.includes("429") || error?.status === 429 || error?.message?.includes("RESOURCE_EXHAUSTED")) {
        reply = "I'm receiving too many messages right now. Please wait a minute and try again!";
      } else {
        reply = "I'm having a little trouble connecting to my brain right now. Please try again later!";
      }
    }

    await ChatRepo.saveMessage(conversationId, reply, SenderEnum.AI);

    return {
      reply,
      sessionId: conversationId
    };
  }

  static async getHistory(sessionId: string) {
    return ChatRepo.getConversation(sessionId);
  }
}
