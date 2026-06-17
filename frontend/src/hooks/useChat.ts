import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Message } from '../types/chat';
import { chatApi } from '../services/apiService';

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const storedSession = localStorage.getItem('spur_chat_session');
    if (storedSession) {
      setSessionId(storedSession);
      fetchHistory(storedSession);
    } else {
      setMessages([{
        id: uuidv4(),
        text: "Hi there! I'm the SpurStore assistant. How can I help you today?",
        sender: 'ai',
        timestamp: new Date().toISOString()
      }]);
    }
  }, []);

  const fetchHistory = async (sid: string) => {
    try {
      setIsLoading(true);
      const history = await chatApi.getHistory(sid);
      if (history && history.messages) {
        setMessages(history.messages);
      }
    } catch (err) {
      console.error('Failed to fetch history', err);
      localStorage.removeItem('spur_chat_session');
      setSessionId(null);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: uuidv4(),
      text,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await chatApi.sendMessage(text, sessionId || undefined);
      
      if (!sessionId && response.sessionId) {
        setSessionId(response.sessionId);
        localStorage.setItem('spur_chat_session', response.sessionId);
      }

      const aiMessage: Message = {
        id: uuidv4(),
        text: response.reply,
        sender: 'ai',
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err: any) {
      console.error('Failed to send message', err);
      setError(err.response?.data?.error || 'Failed to connect. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  return {
    messages,
    isLoading,
    error,
    sendMessage
  };
};
