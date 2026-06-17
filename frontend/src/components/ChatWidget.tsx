import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import styles from '../styles/Chat.module.css';

const SUGGESTIONS = [
  "What is your shipping policy?",
  "How do I return an item?",
  "What are your support hours?",
  "Do you offer free shipping?"
];

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { messages, isLoading, error, sendMessage } = useChat();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    
    const text = inputValue;
    setInputValue('');
    await sendMessage(text);
  };

  const handleSuggestionClick = async (text: string) => {
    if (isLoading) return;
    await sendMessage(text);
  };

  if (!isOpen) {
    return (
      <button className={styles.launcher} onClick={() => setIsOpen(true)}>
        <MessageCircle size={28} />
      </button>
    );
  }

  return (
    <div className={styles.chatWidget}>
      <div className={styles.header}>
        <div style={{ flex: 1 }}>
          <div className={styles.headerTitle}>SpurStore Support</div>
          <div className={styles.headerStatus}>We typically reply in seconds</div>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>
      </div>

      {error && (
        <div className={styles.errorBanner}>
          {error}
        </div>
      )}

      <div className={styles.messageList}>
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`${styles.messageWrapper} ${msg.sender === 'user' ? styles.messageWrapperUser : styles.messageWrapperAi}`}
          >
            <div className={`${styles.messageBubble} ${msg.sender === 'user' ? styles.messageUser : styles.messageAi}`}>
              {msg.text}
            </div>
            <div className={styles.messageTime}>
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className={styles.typingIndicator}>
            <div className={styles.typingDot}></div>
            <div className={styles.typingDot}></div>
            <div className={styles.typingDot}></div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.suggestionsContainer}>
        {SUGGESTIONS.map((suggestion, index) => (
          <button 
            key={index} 
            className={styles.suggestionChip}
            onClick={() => handleSuggestionClick(suggestion)}
            disabled={isLoading}
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form className={styles.inputArea} onSubmit={handleSubmit}>
        <input
          type="text"
          className={styles.input}
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className={styles.sendButton}
          disabled={!inputValue.trim() || isLoading}
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};
