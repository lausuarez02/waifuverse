"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useChat } from "ai/react";
import { Button } from "@/components/ui/8bit/button";
import styles from "./page.module.css";

// Waifu data
const waifuData: Record<string, {
  name: string;
  emoji: string;
  element: string;
}> = {
  w1: { name: "Sakura", emoji: "🌸", element: "fire" },
  w2: { name: "Luna", emoji: "🌙", element: "dark" },
  w3: { name: "Yuki", emoji: "❄️", element: "ice" },
  w4: { name: "Hana", emoji: "🌺", element: "earth" }
};

export default function ChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const waifuId = searchParams.get('waifuId') || 'w1';
  const waifu = waifuData[waifuId];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    body: { waifuId },
    headers: {
      'Authorization': `Bearer ${typeof window !== 'undefined' ? localStorage.getItem('fc_auth_token') : ''}`
    },
    onError: (error) => {
      console.error('Chat error:', error);
    }
  });

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!waifu) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Invalid waifu!</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <Button
          onClick={() => router.push('/game/charm/collection')}
          variant="ghost"
          size="sm"
        >
          ← BACK
        </Button>
        <div className={styles.headerTitle}>
          <span className={styles.waifuEmoji}>{waifu.emoji}</span>
          <h1 className={styles.title}>Chat with {waifu.name}</h1>
        </div>
        <div style={{ width: '80px' }} /> {/* Spacer for centering */}
      </div>

      {/* Chat Messages */}
      <div className={styles.chatContainer}>
        {messages.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyEmoji}>{waifu.emoji}</div>
            <p className={styles.emptyText}>
              Start chatting with {waifu.name}!
            </p>
            <p className={styles.emptyHint}>
              Say hello or ask her anything 💬
            </p>
          </div>
        ) : (
          <div className={styles.messages}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`${styles.message} ${
                  message.role === 'user' ? styles.userMessage : styles.assistantMessage
                }`}
              >
                <div className={styles.messageHeader}>
                  {message.role === 'assistant' && (
                    <span className={styles.messageEmoji}>{waifu.emoji}</span>
                  )}
                  <span className={styles.messageSender}>
                    {message.role === 'user' ? 'You' : waifu.name}
                  </span>
                </div>
                <div className={styles.messageContent}>{message.content}</div>
              </div>
            ))}
            {isLoading && (
              <div className={`${styles.message} ${styles.assistantMessage}`}>
                <div className={styles.messageHeader}>
                  <span className={styles.messageEmoji}>{waifu.emoji}</span>
                  <span className={styles.messageSender}>{waifu.name}</span>
                </div>
                <div className={styles.messageContent}>
                  <span className={styles.typingIndicator}>...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className={styles.inputForm}>
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder={`Message ${waifu.name}...`}
          className={styles.input}
          disabled={isLoading}
        />
        <Button
          type="submit"
          size="lg"
          disabled={isLoading || !input.trim()}
          className={styles.sendButton}
        >
          {isLoading ? '...' : '💬 SEND'}
        </Button>
      </form>
    </div>
  );
}
