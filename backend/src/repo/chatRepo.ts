import { prisma } from '../config/db';
import { SenderEnum } from '../enum/senderEnum';

export class ChatRepo {
  static async createConversation() {
    return prisma.conversation.create({
      data: {}
    });
  }

  static async getConversation(conversationId: string) {
    return prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        messages: {
          orderBy: { timestamp: 'asc' }
        }
      }
    });
  }

  static async saveMessage(conversationId: string, text: string, sender: SenderEnum) {
    return prisma.message.create({
      data: {
        text,
        sender,
        conversationId
      }
    });
  }
}
