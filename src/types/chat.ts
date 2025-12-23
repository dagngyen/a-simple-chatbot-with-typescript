export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  [key: string]: any;
}

export interface AIConfig {
  model: string;
  temperature: number;
}

// src/types/chat.ts
export interface ChatResponse {
    success: boolean;
    data: ChatMessage;
    timestamp: Date;
}