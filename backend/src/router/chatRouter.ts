import { Router } from 'express';
import { ChatController } from '../controller/chatController';

export const chatRouter = Router();

chatRouter.post('/message', ChatController.handleMessage);
chatRouter.get('/session/:sessionId', ChatController.getHistory);
