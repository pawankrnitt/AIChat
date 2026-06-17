import { Request, Response } from 'express';
import { chatMessageSchema } from '../schema/chatSchema';
import { ChatService } from '../service/chatService';

export class ChatController {
  static async handleMessage(req: Request, res: Response): Promise<void> {
    try {
      const validatedData = chatMessageSchema.parse(req.body);

      const { reply, sessionId } = await ChatService.generateReply(
        validatedData.sessionId || '',
        validatedData.message
      );

      res.status(200).json({ reply, sessionId });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        res.status(400).json({ error: 'Invalid input', details: error.errors });
      } else {
        console.error('Controller Error:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  static async getHistory(req: Request, res: Response): Promise<void> {
    try {
      const { sessionId } = req.params;
      if (!sessionId) {
        res.status(400).json({ error: 'sessionId is required' });
        return;
      }

      const history = await ChatService.getHistory(sessionId as string);
      if (!history) {
        res.status(404).json({ error: 'Session not found' });
        return;
      }

      res.status(200).json(history);
    } catch (error) {
      console.error('History Error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
